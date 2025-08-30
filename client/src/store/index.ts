import { create } from 'zustand'
import { devtools } from 'zustand/middleware'
import { User, QueryParams, InitializationState } from '@/types'

// Auth Store
interface AuthState {
  user: User | null
  isAuthenticated: boolean
  authToken: string | null
  setUser: (user: User | null) => void
  setAuthToken: (token: string | null) => void
  logout: () => void
}

export const useAuthStore = create<AuthState>()(
  devtools(
    (set) => ({
      user: null,
      isAuthenticated: false,
      authToken: null,
      setUser: (user) => set({ user, isAuthenticated: !!user }),
      setAuthToken: (authToken) => set({ authToken }),
      logout: () => set({ user: null, isAuthenticated: false, authToken: null }),
    }),
    { name: 'auth-store' }
  )
)

// Query Params Store
interface QueryParamsState {
  params: QueryParams
  setParams: (params: QueryParams) => void
  addParam: (key: string, value: string) => void
  removeParam: (key: string) => void
  clearParams: () => void
}

export const useQueryParamsStore = create<QueryParamsState>()(
  devtools(
    (set, get) => ({
      params: {},
      setParams: (params) => set({ params }),
      addParam: (key, value) => {
        const { params } = get()
        const truncatedKey = key.slice(0, 10)
        const truncatedValue = value.slice(0, 30)
        set({ params: { ...params, [truncatedKey]: truncatedValue } })
      },
      removeParam: (key) => {
        const { params } = get()
        const newParams = { ...params }
        delete newParams[key]
        set({ params: newParams })
      },
      clearParams: () => set({ params: {} }),
    }),
    { name: 'query-params-store' }
  )
)

// Initialization Store
interface InitializationStore {
  state: InitializationState
  setLoading: (loading: boolean) => void
  setComplete: (complete: boolean) => void
  setError: (error: string | null) => void
  reset: () => void
}

export const useInitializationStore = create<InitializationStore>()(
  devtools(
    (set) => ({
      state: {
        isLoading: false,
        isComplete: false,
        error: null,
      },
      setLoading: (isLoading) => set((state) => ({ state: { ...state.state, isLoading } })),
      setComplete: (isComplete) => set((state) => ({ state: { ...state.state, isComplete } })),
      setError: (error) => set((state) => ({ state: { ...state.state, error } })),
      reset: () => set({
        state: {
          isLoading: false,
          isComplete: false,
          error: null,
        }
      }),
    }),
    { name: 'initialization-store' }
  )
)

// API Data Store
interface ApiDataState {
  users: User[]
  settings: any
  analytics: any
  permissions: any
  setUsers: (users: User[]) => void
  setSettings: (settings: any) => void
  setAnalytics: (analytics: any) => void
  setPermissions: (permissions: any) => void
  reset: () => void
}

export const useApiDataStore = create<ApiDataState>()(
  devtools(
    (set) => ({
      users: [],
      settings: null,
      analytics: null,
      permissions: null,
      setUsers: (users) => set({ users }),
      setSettings: (settings) => set({ settings }),
      setAnalytics: (analytics) => set({ analytics }),
      setPermissions: (permissions) => set({ permissions }),
      reset: () => set({
        users: [],
        settings: null,
        analytics: null,
        permissions: null,
      }),
    }),
    { name: 'api-data-store' }
  )
)

// UI Store
interface UiState {
  isLoading: boolean
  theme: 'light' | 'dark'
  sidebarOpen: boolean
  notifications: Array<{ id: string; message: string; type: 'success' | 'error' | 'warning' | 'info' }>
  setLoading: (loading: boolean) => void
  setTheme: (theme: 'light' | 'dark') => void
  toggleSidebar: () => void
  addNotification: (notification: Omit<UiState['notifications'][0], 'id'>) => void
  removeNotification: (id: string) => void
}

export const useUiStore = create<UiState>()(
  devtools(
    (set, get) => ({
      isLoading: false,
      theme: 'light',
      sidebarOpen: false,
      notifications: [],
      setLoading: (isLoading) => set({ isLoading }),
      setTheme: (theme) => set({ theme }),
      toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
      addNotification: (notification) => {
        const id = Date.now().toString()
        set((state) => ({
          notifications: [...state.notifications, { ...notification, id }]
        }))
        // Auto remove after 5 seconds
        setTimeout(() => {
          get().removeNotification(id)
        }, 5000)
      },
      removeNotification: (id) => set((state) => ({
        notifications: state.notifications.filter(n => n.id !== id)
      })),
    }),
    { name: 'ui-store' }
  )
)

// Form Store
interface FormState {
  formData: Record<string, any>
  errors: Record<string, string>
  isSubmitting: boolean
  setFormData: (data: Record<string, any>) => void
  setFieldValue: (field: string, value: any) => void
  setErrors: (errors: Record<string, string>) => void
  setFieldError: (field: string, error: string) => void
  setSubmitting: (submitting: boolean) => void
  reset: () => void
}

export const useFormStore = create<FormState>()(
  devtools(
    (set) => ({
      formData: {},
      errors: {},
      isSubmitting: false,
      setFormData: (formData) => set({ formData }),
      setFieldValue: (field, value) => set((state) => ({
        formData: { ...state.formData, [field]: value }
      })),
      setErrors: (errors) => set({ errors }),
      setFieldError: (field, error) => set((state) => ({
        errors: { ...state.errors, [field]: error }
      })),
      setSubmitting: (isSubmitting) => set({ isSubmitting }),
      reset: () => set({
        formData: {},
        errors: {},
        isSubmitting: false,
      }),
    }),
    { name: 'form-store' }
  )
)

// Navigation Store
interface NavigationState {
  currentRoute: string
  previousRoute: string
  breadcrumbs: Array<{ label: string; path: string }>
  setCurrentRoute: (route: string) => void
  setBreadcrumbs: (breadcrumbs: NavigationState['breadcrumbs']) => void
  addBreadcrumb: (breadcrumb: { label: string; path: string }) => void
}

export const useNavigationStore = create<NavigationState>()(
  devtools(
    (set, get) => ({
      currentRoute: '/',
      previousRoute: '/',
      breadcrumbs: [],
      setCurrentRoute: (currentRoute) => {
        const previousRoute = get().currentRoute
        set({ currentRoute, previousRoute })
      },
      setBreadcrumbs: (breadcrumbs) => set({ breadcrumbs }),
      addBreadcrumb: (breadcrumb) => set((state) => ({
        breadcrumbs: [...state.breadcrumbs, breadcrumb]
      })),
    }),
    { name: 'navigation-store' }
  )
)
