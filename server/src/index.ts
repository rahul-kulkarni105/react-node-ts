import express from 'express';
import path from 'path';
import fs from 'fs/promises';
import helmet from 'helmet';
import cors from 'cors';
import compression from 'compression';
import rateLimit from 'express-rate-limit';
import { logger } from './utils/logger';
import { authService } from './services/authService';

const app = express();
const PORT = process.env.PORT || 8080;

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
  message: 'Too many requests from this IP, please try again later.',
  standardHeaders: true,
  legacyHeaders: false,
});

// Security middleware
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'"],
      scriptSrc: ["'self'"],
      imgSrc: ["'self'", "data:", "https:"],
    },
  },
}));

app.use(cors({
  origin: process.env.NODE_ENV === 'production' 
    ? ['https://yourdomain.com'] 
    : ['http://localhost:3000', 'http://localhost:5173'],
  credentials: true,
}));

app.use(compression());
app.use(limiter);
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Health check endpoint
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
  });
});

// API routes
app.get('/api/status', (req, res) => {
  res.json({ status: 'API is running' });
});

// Serve static files from client build
app.use(express.static(path.join(__dirname, '../client/dist')));

// Main route - inject auth token into HTML
app.get('*', async (req, res) => {
  try {
    logger.info('Serving main application', { ip: req.ip, userAgent: req.get('User-Agent') });
    
    // Get auth token
    const authToken = await authService.getAuthToken();
    
    // Read the HTML file
    const htmlPath = path.join(__dirname, '../client/dist/index.html');
    let html = await fs.readFile(htmlPath, 'utf-8');
    
    // Inject auth token into HTML
    const tokenInput = `<input type="hidden" id="auth-token" value="${authToken}" />`;
    html = html.replace('<body>', `<body>${tokenInput}`);
    
    res.send(html);
  } catch (error) {
    const err = error as Error
    logger.error('Error serving main application', { error: err.message, stack: err.stack });
    res.status(500).send('Internal Server Error');
  }
});

// Global error handler
app.use((err: Error, req: express.Request, res: express.Response, next: express.NextFunction) => {
  logger.error('Unhandled error', { error: err.message, stack: err.stack });
  res.status(500).json({ error: 'Internal Server Error' });
});

// Graceful shutdown
process.on('SIGTERM', async () => {
  logger.info('SIGTERM received, shutting down gracefully');
  process.exit(0);
});

process.on('SIGINT', async () => {
  logger.info('SIGINT received, shutting down gracefully');
  process.exit(0);
});

// Main async function to start server
async function startServer(): Promise<void> {
  try {
    // Validate environment variables inline
    const requiredEnvVars = ['NODE_ENV'];
    const missingVars: string[] = [];

    for (const envVar of requiredEnvVars) {
      if (!process.env[envVar]) {
        missingVars.push(envVar);
      }
    }

    if (missingVars.length > 0) {
      logger.warn('Missing environment variables, using defaults', { missingVars });
    }

    // Set defaults for missing environment variables
    process.env.NODE_ENV = process.env.NODE_ENV || 'development';
    process.env.PORT = process.env.PORT || '8080';
    process.env.LOG_LEVEL = process.env.LOG_LEVEL || 'info';
    process.env.AUTH_URL = process.env.AUTH_URL || 'https://mock-auth-endpoint.com/oauth/token';
    process.env.CLIENT_ID = process.env.CLIENT_ID || 'mock_client_id';
    process.env.CLIENT_SECRET = process.env.CLIENT_SECRET || 'mock_client_secret';

    logger.info('Environment validation completed', {
      nodeEnv: process.env.NODE_ENV,
      port: process.env.PORT,
      logLevel: process.env.LOG_LEVEL
    });
    
    // Start server
    app.listen(PORT, () => {
      logger.info(`Server running on port ${PORT}`, { 
        port: PORT, 
        nodeEnv: process.env.NODE_ENV,
        nodeVersion: process.version 
      });
    });
  } catch (error) {
    const err = error as Error
    logger.error('Failed to start server', { error: err.message, stack: err.stack });
    process.exit(1);
  }
}

// Start the server
startServer();
