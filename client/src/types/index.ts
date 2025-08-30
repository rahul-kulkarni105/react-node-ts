export interface User {
  id: string
  name: string
  email: string
}

export interface ApiResponse<T = any> {
  data: T
  message: string
  success: boolean
}

export interface ApiError {
  message: string
  code?: string
  status?: number
}

export interface FormData {
  firstInput: string
  secondInput: string
}

export interface QueryParams {
  [key: string]: string
}

export interface InitializationState {
  isLoading: boolean
  isComplete: boolean
  error: string | null
}

export interface AppState {
  user: User | null
  isAuthenticated: boolean
  authToken: string | null
  queryParams: QueryParams
  initialization: InitializationState
}

export interface ApiData {
  users: User[]
  settings: any
  analytics: any
  permissions: any
}
