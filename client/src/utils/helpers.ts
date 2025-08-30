// Environment utilities
export const env = {
  isMock: () => import.meta.env.VITE_ENVIRONMENT === 'mock',
  isDevelopment: () => import.meta.env.VITE_ENVIRONMENT === 'development' || import.meta.env.DEV,
  isProduction: () => import.meta.env.VITE_ENVIRONMENT === 'production',
  getApiBaseUrl: () => import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api',
}

// Query parameter utilities
export const queryParams = {
  parse: (search: string): Record<string, string> => {
    const params = new URLSearchParams(search)
    const result: Record<string, string> = {}
    
    for (const [key, value] of params) {
      const truncatedKey = key.slice(0, 10)
      const truncatedValue = value.slice(0, 30)
      result[truncatedKey] = truncatedValue
    }
    
    return result
  },
  
  saveToSession: (params: Record<string, string>) => {
    for (const [key, value] of Object.entries(params)) {
      sessionStorage.setItem(`qp_${key}`, value)
    }
  },
  
  loadFromSession: (): Record<string, string> => {
    const result: Record<string, string> = {}
    
    for (let i = 0; i < sessionStorage.length; i++) {
      const key = sessionStorage.key(i)
      if (key?.startsWith('qp_')) {
        const paramKey = key.slice(3)
        const value = sessionStorage.getItem(key)
        if (value) {
          result[paramKey] = value
        }
      }
    }
    
    return result
  },
}

// Analytics utilities
export const analytics = {
  init: () => {
    console.log('Analytics initialized')
    // In a real app, this would initialize Google Analytics, Mixpanel, etc.
  },
  
  pageView: (path: string) => {
    console.log(`Page view: ${path}`)
    // In a real app, this would track page views
  },
  
  event: (eventName: string, properties?: Record<string, any>) => {
    console.log(`Event: ${eventName}`, properties)
    // In a real app, this would track custom events
  },
}

// Logger utilities
export const logger = {
  info: (message: string, data?: any) => {
    if (env.isDevelopment() || import.meta.env.VITE_DEBUG === 'true') {
      console.log(`[INFO] ${message}`, data || '')
    }
  },
  
  error: (message: string, error?: any) => {
    console.error(`[ERROR] ${message}`, error || '')
  },
  
  warn: (message: string, data?: any) => {
    console.warn(`[WARN] ${message}`, data || '')
  },
}

// Auth utilities
export const auth = {
  getTokenFromHiddenInput: (): string | null => {
    const hiddenInput = document.getElementById('auth-token') as HTMLInputElement
    return hiddenInput?.value || null
  },
  
  saveTokenToStorage: (token: string) => {
    localStorage.setItem('authToken', token)
  },
  
  getTokenFromStorage: (): string | null => {
    return localStorage.getItem('authToken')
  },
  
  clearToken: () => {
    localStorage.removeItem('authToken')
    const hiddenInput = document.getElementById('auth-token') as HTMLInputElement
    if (hiddenInput) {
      hiddenInput.value = ''
    }
  },
}

// Validation utilities
export const validation = {
  isNumber: (value: string) => /^\d+$/.test(value),
  
  isMaxLength: (value: string, max: number) => value.length <= max,
  
  isRequired: (value: string) => value.trim().length > 0,
  
  validateFirstInput: (value: string): string | null => {
    if (!value.trim()) {
      return 'First input is required'
    }
    
    if (!/^\d+$/.test(value)) {
      return 'First input must contain only numbers'
    }
    
    if (value.length > 4) {
      return 'First input must be 4 digits or less'
    }
    
    return null
  },
  
  validateSecondInput: (value: string): string | null => {
    if (!value.trim()) {
      return 'Second input is required'
    }
    
    if (!/^\d+$/.test(value)) {
      return 'Second input must contain only numbers'
    }
    
    if (value.length > 11) {
      return 'Second input must be 11 digits or less'
    }
    
    return null
  },
}

// Debounce utility
export const debounce = <T extends (...args: any[]) => any>(
  func: T,
  delay: number
): ((...args: Parameters<T>) => void) => {
  let timeoutId: NodeJS.Timeout
  
  return (...args: Parameters<T>) => {
    clearTimeout(timeoutId)
    timeoutId = setTimeout(() => func(...args), delay)
  }
}

// Throttle utility
export const throttle = <T extends (...args: any[]) => any>(
  func: T,
  delay: number
): ((...args: Parameters<T>) => void) => {
  let lastCall = 0
  
  return (...args: Parameters<T>) => {
    const now = Date.now()
    if (now - lastCall >= delay) {
      lastCall = now
      func(...args)
    }
  }
}


