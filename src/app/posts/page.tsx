"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Post } from "@/entities/post"
import { Header } from "@/widgets/header"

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
      const res = await fetch(`/api/posts?page=${pageNum}&limit=6&published=true`)
      const data = await res.json()
      setData(data)
    } catch (error) {
      console.error("Failed to fetch posts:", error)
    } finally {
      setLoading(false)
    }
  }
  
  if (loading) {
    return (
      <div className="min-h-screen">
        <Header />
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
        </div>
      </div>
    )
  }
  
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1 py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h1 className="text-4xl font-bold mb-4">All Posts</h1>
              <p className="text-muted-foreground">
                Discover stories, thinking, and expertise from writers on any topic.
              </p>
            </div>
            
            {data?.posts.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-muted-foreground">No posts yet. Be the first to write one!</p>
              </div>
            ) : (
              <>
                <div className="grid gap-8">
                  {data?.posts.map((post, index) => (
                    <article
                      key={post.id}
                      className="group rounded-xl border bg-card overflow-hidden hover:shadow-lg transition-all duration-300"
                    >
                      <div className="md:flex">
                        <div className={`md:w-48 h-48 md:h-auto ${index % 3 === 0 ? 'bg-gradient-to-br from-blue-400 to-blue-600' : index % 3 === 1 ? 'bg-gradient-to-br from-purple-400 to-purple-600' : 'bg-gradient-to-br from-green-400 to-green-600'}`}></div>
                        <div className="flex-1 p-6">
                          <Link href={`/posts/${post.id}`}>
                            <h2 className="text-2xl font-semibold mb-2 group-hover:text-primary transition-colors line-clamp-2">
                              {post.title}
                            </h2>
                          </Link>
                          <p className="text-muted-foreground mb-4 line-clamp-3">
                            {post.content}
                          </p>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-medium text-sm">
                                A
                              </div>
                              <span className="text-sm text-muted-foreground">Author</span>
                            </div>
                            <div className="text-sm text-muted-foreground">
                              {new Date(post.createdAt!).toLocaleDateString("en-US", {
                                year: "numeric",
                                month: "long",
                                day: "numeric"
                              })}
                            </div>
                          </div>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
                
                <div className="flex justify-center gap-4 mt-12">
                  <button
                    onClick={() => setPage(p => Math.max(1, p - 1))}
                    disabled={page === 1}
                    className="px-6 py-2 border rounded-lg hover:bg-accent disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    ← Previous
                  </button>
                  <span className="px-4 py-2 text-sm font-medium">
                    Page {page} of {data?.pagination.pages || 1}
                  </span>
                  <button
                    onClick={() => setPage(p => Math.min((data?.pagination.pages || 1), p + 1))}
                    disabled={page === (data?.pagination.pages || 1)}
                    className="px-6 py-2 border rounded-lg hover:bg-accent disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    Next →
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </main>
      
      <footer className="border-t py-8">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          © 2026 Blog Platform. All rights reserved.
        </div>
      </footer>
    </div>
  )
}
