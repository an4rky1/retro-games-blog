export interface User {
  id: number
  email: string
  name: string | null
  bio: string | null
  role: string
  createdAt: Date | null
  updatedAt: Date | null
}

export interface UserSession {
  userId: number
  email: string
}

export interface UserPublic extends Omit<User, "password"> {}
