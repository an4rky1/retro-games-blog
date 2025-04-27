// Dashboard feature types

export interface DashboardStats {
  totalPosts: number
  publishedPosts: number
  draftPosts: number
  totalViews?: number
}

export interface DashboardPost {
  id: number
  title: string
  status: 'published' | 'draft'
  createdAt: string
  views?: number
}

export interface DashboardState {
  stats: DashboardStats | null
  posts: DashboardPost[]
  isLoading: boolean
  error: string | null
}

export function calculateStats(posts: DashboardPost[]): DashboardStats {
  return {
    totalPosts: posts.length,
    publishedPosts: posts.filter(p => p.status === 'published').length,
    draftPosts: posts.filter(p => p.status === 'draft').length,
  }
}
