import React, { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { useInitializationQueries } from '@/hooks/useQueries'
import { useAuthStore, useQueryParamsStore, useApiDataStore, useInitializationStore } from '@/store'
import { queryParams, analytics, logger, auth } from '@/utils/helpers'
import Loader from '@/components/Loader'

interface InitializationWrapperProps {
  children: React.ReactNode
}

const InitializationWrapper: React.FC<InitializationWrapperProps> = ({ children }) => {
  const location = useLocation()
  const setAuthToken = useAuthStore(state => state.setAuthToken)
  const { setParams } = useQueryParamsStore()
  const { setUsers, setSettings, setAnalytics, setPermissions } = useApiDataStore()
  const { state: initState, setLoading, setComplete, setError } = useInitializationStore()
  
  const {
    usersQuery,
    settingsQuery,
    analyticsQuery,
    permissionsQuery,
    isLoading,
    isError,
    isSuccess,
    errors,
  } = useInitializationQueries()

  useEffect(() => {
    const initializeApp = async () => {
      try {
        setLoading(true)
        setError(null)

        // 1. Setup analytics and tracking
        analytics.init()
        logger.info('Analytics initialized')

        // 2. Handle query parameters
        const parsedParams = queryParams.parse(location.search)
        setParams(parsedParams)
        queryParams.saveToSession(parsedParams)
        logger.info('Query parameters processed', parsedParams)

        // 3. Get auth token from hidden input
        const token = auth.getTokenFromHiddenInput()
        if (token) {
          setAuthToken(token)
          auth.saveTokenToStorage(token)
          logger.info('Auth token extracted and saved')
        }

        // 4. Track page view
        analytics.pageView(location.pathname)

      } catch (error) {
        logger.error('Initialization error', error)
        setError(error instanceof Error ? error.message : 'Initialization failed')
      }
    }

    initializeApp()
  }, [location, setAuthToken, setParams, setLoading, setError])

  // Handle API query results
  useEffect(() => {
    if (isSuccess) {
      // Save API responses to store
      if (usersQuery.data?.data) {
        setUsers(usersQuery.data.data)
      }
      if (settingsQuery.data?.data) {
        setSettings(settingsQuery.data.data)
      }
      if (analyticsQuery.data?.data) {
        setAnalytics(analyticsQuery.data.data)
      }
      if (permissionsQuery.data?.data) {
        setPermissions(permissionsQuery.data.data)
      }

      setComplete(true)
      setLoading(false)
      logger.info('All initialization queries completed successfully')
    }
  }, [
    isSuccess,
    usersQuery.data,
    settingsQuery.data,
    analyticsQuery.data,
    permissionsQuery.data,
    setUsers,
    setSettings,
    setAnalytics,
    setPermissions,
    setComplete,
    setLoading,
  ])

  // Handle errors
  useEffect(() => {
    if (isError) {
      const errorMessage = errors.join(', ')
      setError(errorMessage)
      setLoading(false)
      logger.error('Initialization queries failed', errors)
    }
  }, [isError, errors, setError, setLoading])

  // Show loader during initialization
  if (isLoading || !initState.isComplete) {
    return (
      <Loader
        fullScreen
        message="Initializing application..."
        size={64}
      />
    )
  }

  // Show error if initialization failed
  if (initState.error) {
    return (
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
        padding: '2rem',
        textAlign: 'center',
      }}>
        <h1 style={{ color: '#dc2626', marginBottom: '1rem' }}>
          Initialization Error
        </h1>
        <p style={{ color: '#666', marginBottom: '2rem' }}>
          {initState.error}
        </p>
        <button
          onClick={() => window.location.reload()}
          style={{
            padding: '0.75rem 1.5rem',
            backgroundColor: '#3b82f6',
            color: 'white',
            border: 'none',
            borderRadius: '0.375rem',
            cursor: 'pointer',
          }}
        >
          Retry
        </button>
      </div>
    )
  }

  return <>{children}</>
}

export default InitializationWrapper
