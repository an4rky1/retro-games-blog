"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Post } from "@/entities/post"

interface PostsResponse {
  posts: Post[]
  pagination: { page: number; limit: number; total: number; pages: number }
}

export default function PostsPage() {
  const [data, setData] = useState<PostsResponse | null>(null)
  const [loading, setLoading] = useState(true)
  const [page, setPage] = useState(1)
  
  useEffect(() => {
    fetchPosts(page)
  }, [page])
  
  const fetchPosts = async (pageNum: number) => {
    setLoading(true)
    try {
      const res = await fetch(`/api/posts?page=${pageNum}&limit=5&published=true`)
      const data = await res.json()
      setData(data)
    } catch (error) {
      console.error("Failed to fetch posts:", error)
    } finally {
      setLoading(false)
    }
  }
  
  if (loading) return <div>Loading...</div>
  if (!data) return <div>Failed to load posts</div>
  
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">All Posts</h1>
      
      <div className="space-y-6">
        {data.posts.map((post) => (
          <article key={post.id} className="border rounded-lg p-6">
            <Link href={`/posts/${post.id}`}>
              <h2 className="text-xl font-semibold hover:text-blue-600">{post.title}</h2>
            </Link>
            <p className="text-gray-600 mt-2 line-clamp-3">{post.content}</p>
            <div className="mt-4 text-sm text-gray-500">
              {new Date(post.createdAt!).toLocaleDateString()}
            </div>
          </article>
        ))}
      </div>
      
      <div className="flex justify-center gap-4 mt-8">
        <button
          onClick={() => setPage(p => Math.max(1, p - 1))}
          disabled={page === 1}
          className="px-4 py-2 border rounded disabled:opacity-50"
        >
          Previous
        </button>
        <span className="py-2">
          Page {page} of {data.pagination.pages}
        </span>
        <button
          onClick={() => setPage(p => Math.min(data.pagination.pages, p + 1))}
          disabled={page === data.pagination.pages}
          className="px-4 py-2 border rounded disabled:opacity-50"
        >
          Next
        </button>
      </div>
    </div>
  )
}
