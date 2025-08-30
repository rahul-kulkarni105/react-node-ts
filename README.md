# React Node App

A full-stack web application with React frontend and Node.js/Express backend.

## Project Structure

```
react-node-app/
├── server/                 # Node.js/Express backend
│   ├── src/
│   │   ├── index.ts       # Main server file
│   │   ├── services/      # Auth and other services
│   │   └── utils/         # Logging and validation utilities
│   ├── dist/              # Built JavaScript files
│   ├── logs/              # Winston log files
│   └── package.json
├── client/                # React frontend
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── pages/         # Page components
│   │   ├── store/         # Zustand state management
│   │   ├── hooks/         # React Query hooks
│   │   ├── utils/         # Utility functions
│   │   ├── styles/        # Styled-components themes
│   │   └── types/         # TypeScript type definitions
│   ├── dist/              # Built client files
│   └── package.json
└── package.json           # Root workspace configuration
```

## Features Implemented

### Server (Node.js/Express)
- ✅ Express server running on port 8080
- ✅ TypeScript with proper build configuration
- ✅ Winston logging with industry-standard setup
- ✅ Client credentials auth flow with mock endpoint
- ✅ Auth token injection into HTML before serving
- ✅ Health check endpoint (/health)
- ✅ Security middlewares (helmet, cors, rate limiting, compression)
- ✅ Async/await pattern throughout
- ✅ Request timeouts on API calls
- ✅ Error handling and graceful shutdown

### Client (React 18 + Vite)
- ✅ React 18 with TypeScript
- ✅ Vite build system with optimized configuration
- ✅ Multiple environment configurations (.env files)
- ✅ Zustand state management with 7 store slices
- ✅ React Query for API calls
- ✅ React Router with lazy loading and Suspense
- ✅ Styled-components with comprehensive theme system
- ✅ Error pages (7 different error routes)
- ✅ Form validation with Welcome page
- ✅ Landing page with data display
- ✅ Code splitting and bundle optimization

### Initialization Flow
- ✅ 4 parallel API calls before Welcome page loads
- ✅ Query parameter processing with 30-char limit
- ✅ Session storage management
- ✅ Analytics/tracking setup
- ✅ Auth token extraction from hidden input
- ✅ Error handling with redirect to error pages

## Scripts

### Root Level
```bash
npm run install:all     # Install all dependencies
npm run build          # Build both server and client
npm run start          # Start the server
npm run dev            # Run both server and client in dev mode
```

### Server
```bash
cd server
npm run build          # Build TypeScript to JavaScript
npm run start          # Start production server
npm run dev            # Start development server with hot reload
```

### Client
```bash
cd client
npm run build          # Build for production
npm run dev            # Start development server
npm run test           # Run tests
npm run lint           # Run ESLint
```

## Environment Configuration

The client supports multiple environments:
- `.env` - Base configuration
- `.env.local` - Local development
- `.env.mock` - Mock API environment
- `.env.development` - Development server
- `.env.qa` - QA environment
- `.env.staging` - Staging environment
- `.env.production` - Production environment

## Current Status

✅ **COMPLETED**: 
- Full project structure created
- Server builds and runs successfully
- Client builds successfully
- Basic tests pass
- All major requirements implemented

🔄 **READY FOR TESTING**:
- Server is running on port 8080
- Client build is available in dist/
- All routes and error handling implemented

## Next Steps

1. Copy client build to server: `cp -r client/dist server/client`
2. Access application at: `http://localhost:8080`
3. Test the complete flow:
   - Welcome page with form validation
   - Form submission and navigation to landing page
   - Error page navigation
   - API data display

## Key Technologies

- **Backend**: Node.js, Express, TypeScript, Winston, Helmet, Axios
- **Frontend**: React 18, Vite, TypeScript, Zustand, React Query, Styled-components
- **Testing**: Vitest, React Testing Library
- **Build**: TypeScript compiler, Vite bundler
- **Linting**: ESLint, Prettier

The application follows enterprise-level patterns with proper error handling, logging, security measures, and optimized build configurations.
