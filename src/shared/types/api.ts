// API Request/Response types

export interface LoginRequest {
  email: string
  password: string
}

export interface RegisterRequest {
  email: string
  password: string
  name: string
}

export interface AuthResponse {
  user: {
    id: number
    email: string
    name: string | null
  }
}

export interface PostCreateRequest {
  title: string
  content: string
  published?: boolean
}

export interface PostUpdateRequest {
  title?: string
  content?: string
  published?: boolean
}

export interface PostResponse {
  post: {
    id: number
    title: string
    content: string
    published: boolean
    userId: number | null
    createdAt: Date | null
    updatedAt: Date | null
  }
}

export interface PostsResponse {
  posts: Array<{
    id: number
    title: string
    content: string
    published: boolean
    userId: number | null
    createdAt: Date | null
    updatedAt: Date | null
  }>
  pagination: {
    page: number
    limit: number
    total: number
    pages: number
  }
}

export interface ProfileResponse {
  user: {
    id: number
    email: string
    name: string | null
    bio: string | null
    role: string
    createdAt: Date | null
    updatedAt: Date | null
  }
}

export interface ProfileUpdateRequest {
  name?: string
  bio?: string
}

export interface SearchResponse {
  posts: Array<{
    id: number
    title: string
    content: string
    published: boolean
    createdAt: Date | null
  }>
  tags: Array<{
    id: number
    name: string
  }>
}
