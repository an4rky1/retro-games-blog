"use client"

import { useEffect, useState } from "react"
import { useParams } from "next/navigation"
import Link from "next/link"
import { Post } from "@/entities/post"
import { Header } from "@/widgets/header"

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

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col bg-[rgb(var(--background))]">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <div className="text-6xl mb-4">🕹️</div>
            <p className="font-vt323 text-xl text-[rgb(var(--foreground))] blink">LOADING...</p>
          </div>
        </main>
      </div>
    )
  }

  if (!post) {
    return (
      <div className="min-h-screen flex flex-col bg-[rgb(var(--background))]">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <div className="text-6xl mb-4">❌</div>
            <p className="font-vt323 text-xl text-[rgb(var(--foreground))]">POST NOT FOUND</p>
            <div className="mt-6">
              <Link href="/posts" className="nes-btn nes-btn-primary">
                ← BACK TO POSTS
              </Link>
            </div>
          </div>
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col bg-[rgb(var(--background))]">
      <Header />
      <main className="flex-1">
        <div className="container-retro max-w-3xl mx-auto py-8 px-4">
          <div className="mb-6">
            <Link href="/posts" className="nes-btn nes-btn-primary">
              ← BACK TO POSTS
            </Link>
          </div>
          <article>
            <h1 className="text-glow">{post.title}</h1>
            <div className="text-sm text-[rgb(var(--muted-foreground))] font-vt323 mb-8">
              Published on {new Date(post.createdAt!).toLocaleDateString()}
            </div>
            <div className="pixel-card p-8 font-vt323 text-lg leading-relaxed">
              {post.content.split("\n").map((paragraph, i) => (
                <p key={i} className="mb-4">{paragraph}</p>
              ))}
            </div>
          </article>
        </div>
      </main>
    </div>
  )
}
