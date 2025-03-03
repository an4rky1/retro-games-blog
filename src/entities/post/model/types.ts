import { User } from "@/entities/user"

export interface Post {
  id: number
  title: string
  content: string
  published: boolean
  userId: number | null
  author?: User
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
