import { useQuery, useMutation, UseQueryResult, UseMutationResult } from '@tanstack/react-query'
import { mockApi, api } from '@/utils/api'
import { ApiResponse, User } from '@/types'
import { env } from '@/utils/helpers'

// Use mock API in mock environment, real API otherwise
const apiToUse = env.isMock() ? mockApi : api

// Query keys
export const queryKeys = {
  users: ['users'] as const,
  settings: ['settings'] as const,
  analytics: ['analytics'] as const,
  permissions: ['permissions'] as const,
  status: ['status'] as const,
}

// Users query
export const useUsersQuery = (): UseQueryResult<ApiResponse<User[]>, Error> => {
  return useQuery({
    queryKey: queryKeys.users,
    queryFn: async () => {
      const response = await apiToUse.getUsers()
      return response.data
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes
  })
}

// Settings query
export const useSettingsQuery = (): UseQueryResult<ApiResponse<any>, Error> => {
  return useQuery({
    queryKey: queryKeys.settings,
    queryFn: async () => {
      const response = await apiToUse.getSettings()
      return response.data
    },
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
  })
}

// Analytics query
export const useAnalyticsQuery = (): UseQueryResult<ApiResponse<any>, Error> => {
  return useQuery({
    queryKey: queryKeys.analytics,
    queryFn: async () => {
      const response = await apiToUse.getAnalytics()
      return response.data
    },
    staleTime: 1 * 60 * 1000, // 1 minute for analytics
    gcTime: 5 * 60 * 1000,
  })
}

// Permissions query
export const usePermissionsQuery = (): UseQueryResult<ApiResponse<any>, Error> => {
  return useQuery({
    queryKey: queryKeys.permissions,
    queryFn: async () => {
      const response = await apiToUse.getPermissions()
      return response.data
    },
    staleTime: 10 * 60 * 1000, // 10 minutes for permissions
    gcTime: 15 * 60 * 1000,
  })
}

// Status query
export const useStatusQuery = (): UseQueryResult<ApiResponse<any>, Error> => {
  return useQuery({
    queryKey: queryKeys.status,
    queryFn: async () => {
      const response = await api.getStatus()
      return response.data
    },
    enabled: !env.isMock(), // Only run in non-mock environments
    refetchInterval: 30 * 1000, // Refetch every 30 seconds
    staleTime: 0, // Always consider stale
  })
}

// Form submission mutation
export const useFormSubmitMutation = (): UseMutationResult<ApiResponse<any>, Error, any> => {
  return useMutation({
    mutationFn: async (data: any) => {
      const response = await apiToUse.submitForm(data)
      return response.data
    },
    onSuccess: (data) => {
      console.log('Form submitted successfully:', data)
    },
    onError: (error) => {
      console.error('Form submission failed:', error)
    },
  })
}

// Combined initialization queries hook
export const useInitializationQueries = () => {
  const usersQuery = useUsersQuery()
  const settingsQuery = useSettingsQuery()
  const analyticsQuery = useAnalyticsQuery()
  const permissionsQuery = usePermissionsQuery()

  const queries = [usersQuery, settingsQuery, analyticsQuery, permissionsQuery]
  
  const isLoading = queries.some(query => query.isLoading)
  const isError = queries.some(query => query.isError)
  const isSuccess = queries.every(query => query.isSuccess)
  
  const errors = queries
    .filter(query => query.isError)
    .map(query => query.error?.message || 'Unknown error')

  return {
    usersQuery,
    settingsQuery,
    analyticsQuery,
    permissionsQuery,
    isLoading,
    isError,
    isSuccess,
    errors,
  }
}
