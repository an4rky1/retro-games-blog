export interface Post {
  id: number
  title: string
  content: string
  published: boolean
  userId: number | null
  author?: {
    id: number
    email: string
    name: string | null
  }
  createdAt: Date | null
  updatedAt: Date | null
}

export interface PostCreateInput {
  title: string
  content: string
  published?: boolean
}

export interface PostUpdateInput {
  title?: string
  content?: string
  published?: boolean
}
