// Auth feature types

export interface AuthState {
  user: {
    id: number
    email: string
    name: string | null
  } | null
  isAuthenticated: boolean
  isLoading: boolean
  error: string | null
}

export interface AuthTokens {
  accessToken: string
  refreshToken?: string
  expiresIn: number
}

export interface AuthError {
  code: 'INVALID_CREDENTIALS' | 'USER_EXISTS' | 'VALIDATION_ERROR' | 'SERVER_ERROR'
  message: string
  field?: string
}

export type AuthAction = 
  | { type: 'LOGIN_REQUEST' }
  | { type: 'LOGIN_SUCCESS'; payload: AuthState['user'] }
  | { type: 'LOGIN_ERROR'; payload: string }
  | { type: 'REGISTER_REQUEST' }
  | { type: 'REGISTER_SUCCESS'; payload: AuthState['user'] }
  | { type: 'REGISTER_ERROR'; payload: string }
  | { type: 'LOGOUT' }
  | { type: 'CLEAR_ERROR' }
