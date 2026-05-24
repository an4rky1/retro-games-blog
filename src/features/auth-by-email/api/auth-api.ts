// Auth API functions

import type { 
  LoginRequest, 
  RegisterRequest, 
  AuthResponse 
} from '@/shared/types/api'
import type { AuthError } from '../types'

const API_BASE = '/api/auth'

export const authApi = {
  login,
  register,
  logout,
}

async function login(data: LoginRequest): Promise<AuthResponse> {
  const res = await fetch(`${API_BASE}/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })
  
  if (!res.ok) {
    const error = await res.json() as AuthError
    throw error
  }
  
  return res.json() as Promise<AuthResponse>
}

export async function register(data: RegisterRequest): Promise<AuthResponse> {
  const res = await fetch(`${API_BASE}/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })
  
  if (!res.ok) {
    const error = await res.json() as AuthError
    throw error
  }
  
  return res.json() as Promise<AuthResponse>
}

export async function logout(): Promise<void> {
  await fetch(`${API_BASE}/logout`, { 
    method: 'POST' 
  })
}
