import { logger } from './logger';

interface EnvConfig {
  NODE_ENV: string;
  PORT: string;
  AUTH_URL?: string;
  CLIENT_ID?: string;
  CLIENT_SECRET?: string;
  LOG_LEVEL?: string;
}

export function validateEnv(): void {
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
}
