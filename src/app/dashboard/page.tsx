"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Post } from "@/entities/post"
import { Button } from "@/shared/ui/button"

export default function DashboardPage() {
  const [posts, setPosts] = useState<Post[]>([])
  const [loading, setLoading] = useState(true)
  
  useEffect(() => {
    fetchMyPosts()
  }, [])
  
  const fetchMyPosts = async () => {
    try {
      const res = await fetch("/api/posts/my")
      if (res.ok) {
        const data = await res.json()
        setPosts(data.posts)
      }
    } catch (error) {
      console.error("Failed to fetch posts:", error)
    } finally {
      setLoading(false)
    }
  }
  
  const handleDelete = async (id: number) => {
    if (!confirm("Are you sure?")) return
    
    try {
      await fetch(`/api/posts/${id}`, { method: "DELETE" })
      setPosts(posts.filter(p => p.id !== id))
    } catch (error) {
      console.error("Failed to delete:", error)
    }
  }
  
  if (loading) return <div>Loading...</div>
  
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <Link href="/posts/new">
          <Button>Create Post</Button>
        </Link>
      </div>
      
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <div key={post.id} className="border rounded-lg p-4">
            <div className="flex justify-between items-start mb-2">
              <h2 className="font-semibold">{post.title}</h2>
              <span className={`px-2 py-1 text-xs rounded ${
                post.published ? "bg-green-100 text-green-800" : "bg-yellow-100 text-yellow-800"
              }`}>
                {post.published ? "Published" : "Draft"}
              </span>
            </div>
            <p className="text-gray-600 text-sm line-clamp-2 mb-4">{post.content}</p>
            <div className="flex gap-2">
              <Link href={`/posts/${post.id}`} className="text-blue-600 text-sm hover:underline">
                View
              </Link>
              <Link href={`/dashboard/posts/${post.id}/edit`} className="text-blue-600 text-sm hover:underline">
                Edit
              </Link>
              <button
                onClick={() => handleDelete(post.id)}
                className="text-red-600 text-sm hover:underline"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
      
      {posts.length === 0 && (
        <div className="text-center py-12 text-gray-500">
          No posts yet. Create your first post!
        </div>
      )}
    </div>
  )
}
