"use client"

import { useEffect, useState } from "react"
import { useParams } from "next/navigation"
import { Post } from "@/entities/post"

export default function PostPage() {
  const params = useParams()
  const [post, setPost] = useState<Post | null>(null)
  const [loading, setLoading] = useState(true)
  
  useEffect(() => {
    const fetchPost = async () => {
      try {
        const res = await fetch(`/api/posts/${params.id}`)
        const data = await res.json()
        setPost(data.post)
      } catch (error) {
        console.error("Failed to fetch post:", error)
      } finally {
        setLoading(false)
      }
    }
    
    fetchPost()
  }, [params.id])
  
  if (loading) return <div>Loading...</div>
  if (!post) return <div>Post not found</div>
  
  return (
    <article className="container mx-auto px-4 py-8 max-w-3xl">
      <h1 className="text-4xl font-bold mb-4">{post.title}</h1>
      <div className="text-gray-500 mb-8">
        Published on {new Date(post.createdAt!).toLocaleDateString()}
      </div>
      <div className="prose max-w-none">
        {post.content.split("\n").map((paragraph, i) => (
          <p key={i} className="mb-4">{paragraph}</p>
        ))}
      </div>
    </article>
  )
}
