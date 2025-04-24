// Auth utility functions

import { AuthError } from '../types'

export function isAuthError(error: unknown): error is AuthError {
  return (
    typeof error === 'object' &&
    error !== null &&
    'code' in error &&
    'message' in error
  )
}

export function getAuthErrorMessage(error: unknown): string {
  if (isAuthError(error)) {
    return error.message
  }
  if (error instanceof Error) {
    return error.message
  }
  return 'An unexpected error occurred'
}

export function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

export function validatePassword(password: string): { valid: boolean; errors: string[] } {
  const errors: string[] = []
  
  if (password.length < 6) {
    errors.push('Password must be at least 6 characters')
  }
  if (password.length > 100) {
    errors.push('Password must be less than 100 characters')
  }
  
  return {
    valid: errors.length === 0,
    errors
  }
}
