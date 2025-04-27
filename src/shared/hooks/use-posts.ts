// Posts hook

import { useState, useCallback, useEffect } from 'react'

export interface Post {
  id: number
  title: string
  content: string
  published: boolean
  createdAt: Date | null
}

interface UsePostsReturn {
  posts: Post[]
  isLoading: boolean
  hasMore: boolean
  page: number
  loadMore: () => void
  refresh: () => void
}

const POSTS_PER_PAGE = 6

export function usePosts(): UsePostsReturn {
  const [posts, setPosts] = useState<Post[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [page, setPage] = useState(1)
  const [hasMore, setHasMore] = useState(true)

  const fetchPosts = useCallback(async (pageNum: number) => {
    setIsLoading(true)
    try {
      const res = await fetch(`/api/posts?page=${pageNum}&limit=${POSTS_PER_PAGE}&published=true`)
      const data = await res.json()
      
      setPosts(prev => pageNum === 1 ? data.posts : [...prev, ...data.posts])
      setHasMore(pageNum < data.pagination.pages)
    } catch (error) {
      console.error('Failed to fetch posts:', error)
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchPosts(1)
  }, [fetchPosts])

  const loadMore = useCallback(() => {
    if (!isLoading && hasMore) {
      setPage(prev => prev + 1)
      fetchPosts(page + 1)
    }
  }, [isLoading, hasMore, page, fetchPosts])

  const refresh = useCallback(() => {
    setPosts([])
    setPage(1)
    setHasMore(true)
    fetchPosts(1)
  }, [fetchPosts])

  return {
    posts,
    isLoading,
    hasMore,
    page,
    loadMore,
    refresh,
  }
}
