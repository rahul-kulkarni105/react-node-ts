import axios, { AxiosResponse } from 'axios'
import { ApiResponse, User, ApiError } from '@/types'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api'

// Create axios instance with default config
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Request interceptor
apiClient.interceptors.request.use(
  (config) => {
    // Add auth token if available
    const token = localStorage.getItem('authToken') || 
                  document.getElementById('auth-token')?.getAttribute('value')
    
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Response interceptor
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const apiError: ApiError = {
      message: error.response?.data?.message || error.message || 'An error occurred',
      code: error.response?.data?.code || error.code,
      status: error.response?.status,
    }
    
    return Promise.reject(apiError)
  }
)

// Mock API endpoints
export const mockApi = {
  // Users endpoint
  getUsers: (): Promise<AxiosResponse<ApiResponse<User[]>>> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          data: {
            data: [
              { id: '1', name: 'John Doe', email: 'john@example.com' },
              { id: '2', name: 'Jane Smith', email: 'jane@example.com' },
            ],
            message: 'Users fetched successfully',
            success: true,
          },
          status: 200,
          statusText: 'OK',
          headers: {},
          config: {} as any,
        })
      }, 1000)
    })
  },

  // Settings endpoint
  getSettings: (): Promise<AxiosResponse<ApiResponse<any>>> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          data: {
            data: {
              theme: 'light',
              notifications: true,
              language: 'en',
            },
            message: 'Settings fetched successfully',
            success: true,
          },
          status: 200,
          statusText: 'OK',
          headers: {},
          config: {} as any,
        })
      }, 800)
    })
  },

  // Analytics endpoint
  getAnalytics: (): Promise<AxiosResponse<ApiResponse<any>>> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          data: {
            data: {
              pageViews: 1234,
              users: 567,
              bounceRate: 0.25,
            },
            message: 'Analytics fetched successfully',
            success: true,
          },
          status: 200,
          statusText: 'OK',
          headers: {},
          config: {} as any,
        })
      }, 1200)
    })
  },

  // Permissions endpoint
  getPermissions: (): Promise<AxiosResponse<ApiResponse<any>>> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          data: {
            data: {
              canEdit: true,
              canDelete: false,
              canCreate: true,
            },
            message: 'Permissions fetched successfully',
            success: true,
          },
          status: 200,
          statusText: 'OK',
          headers: {},
          config: {} as any,
        })
      }, 900)
    })
  },

  // Form submission endpoint
  submitForm: (data: any): Promise<AxiosResponse<ApiResponse<any>>> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          data: {
            data: { id: Date.now().toString(), ...data },
            message: 'Form submitted successfully',
            success: true,
          },
          status: 200,
          statusText: 'OK',
          headers: {},
          config: {} as any,
        })
      }, 1500)
    })
  },
}

// Real API endpoints (for when backend is available)
export const api = {
  getUsers: () => apiClient.get<ApiResponse<User[]>>('/users'),
  getSettings: () => apiClient.get<ApiResponse<any>>('/settings'),
  getAnalytics: () => apiClient.get<ApiResponse<any>>('/analytics'),
  getPermissions: () => apiClient.get<ApiResponse<any>>('/permissions'),
  submitForm: (data: any) => apiClient.post<ApiResponse<any>>('/form', data),
  getStatus: () => apiClient.get<ApiResponse<any>>('/status'),
}

export default apiClient
