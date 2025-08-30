import React, { Suspense, lazy } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ThemeProvider } from 'styled-components'
import { theme } from '@/styles/theme'
import { GlobalStyle } from '@/styles/components'
import InitializationWrapper from '@/components/InitializationWrapper'
import Loader from '@/components/Loader'

// Lazy load pages
const WelcomePage = lazy(() => import('@/pages/WelcomePage'))
const LandingPage = lazy(() => import('@/pages/LandingPage'))
const NotFoundPage = lazy(() => import('@/pages/ErrorPages').then(module => ({ default: module.NotFoundPage })))
const NotValidPage = lazy(() => import('@/pages/ErrorPages').then(module => ({ default: module.NotValidPage })))
const UnauthorizedPage = lazy(() => import('@/pages/ErrorPages').then(module => ({ default: module.UnauthorizedPage })))
const ServerErrorPage = lazy(() => import('@/pages/ErrorPages').then(module => ({ default: module.ServerErrorPage })))
const NetworkErrorPage = lazy(() => import('@/pages/ErrorPages').then(module => ({ default: module.NetworkErrorPage })))
const TimeoutErrorPage = lazy(() => import('@/pages/ErrorPages').then(module => ({ default: module.TimeoutErrorPage })))
const MaintenancePage = lazy(() => import('@/pages/ErrorPages').then(module => ({ default: module.MaintenancePage })))

// Create a client
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 3,
      retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000),
      staleTime: 5 * 60 * 1000, // 5 minutes
      gcTime: 10 * 60 * 1000, // 10 minutes (formerly cacheTime)
      refetchOnWindowFocus: false,
      refetchOnReconnect: true,
    },
    mutations: {
      retry: 1,
    },
  },
})

const App: React.FC = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider theme={theme}>
        <GlobalStyle />
        <Router>
          <Suspense fallback={<Loader fullScreen message="Loading page..." />}>
            <Routes>
              {/* Main routes with initialization wrapper */}
              <Route
                path="/welcome"
                element={
                  <InitializationWrapper>
                    <WelcomePage />
                  </InitializationWrapper>
                }
              />
              <Route
                path="/landing"
                element={
                  <InitializationWrapper>
                    <LandingPage />
                  </InitializationWrapper>
                }
              />
              
              {/* Error routes (no initialization needed) */}
              <Route path="/error/not-found" element={<NotFoundPage />} />
              <Route path="/error/not-valid" element={<NotValidPage />} />
              <Route path="/error/unauthorized" element={<UnauthorizedPage />} />
              <Route path="/error/server" element={<ServerErrorPage />} />
              <Route path="/error/network" element={<NetworkErrorPage />} />
              <Route path="/error/timeout" element={<TimeoutErrorPage />} />
              <Route path="/error/maintenance" element={<MaintenancePage />} />
              
              {/* Redirect root to welcome */}
              <Route path="/" element={<Navigate to="/welcome" replace />} />
              
              {/* Catch all other routes */}
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Suspense>
        </Router>
      </ThemeProvider>
    </QueryClientProvider>
  )
}

export default App
