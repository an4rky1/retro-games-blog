"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { motion } from "framer-motion"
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
      const result = await res.json()
      setData(result)
    } catch (error) {
      console.error("Failed to fetch posts:", error)
      setData({ posts: [], pagination: { page: 1, limit: 6, total: 0, pages: 0 } })
    } finally {
      setLoading(false)
    }
  }
  
  const posts = data?.posts || []
  const pages = data?.pagination?.pages || 0
  
  return (
    <div className="min-h-screen flex flex-col bg-[rgb(var(--background))]">
      <Header />
      
      <main className="flex-1 py-12">
        <div className="container-retro">
          {/* Header */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <div className="text-4xl mb-4">🎮</div>
            <h1 className="text-2xl font-bold text-[rgb(var(--accent))] text-glow mb-4">
              GAME LIBRARY
            </h1>
            <p className="text-[rgb(var(--muted-foreground))] text-xs max-w-2xl mx-auto leading-loose">
              BROWSE OUR COLLECTION OF RETRO GAMING ARTICLES
            </p>
          </motion.div>
          
          {loading ? (
            <div className="grid md:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="pixel-card animate-pulse">
                  <div className="h-40 bg-[rgb(var(--border))]"></div>
                  <div className="p-4 space-y-3">
                    <div className="h-3 w-20 bg-[rgb(var(--border))]"></div>
                    <div className="h-4 w-full bg-[rgb(var(--border))]"></div>
                    <div className="h-3 w-3/4 bg-[rgb(var(--border))]"></div>
                  </div>
                </div>
              ))}
            </div>
          ) : posts.length === 0 ? (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-12"
            >
              <div className="text-6xl mb-4">📭</div>
              <p className="text-[rgb(var(--foreground))] text-[11px] mb-2">NO POSTS YET</p>
              <p className="text-[rgb(var(--muted-foreground))] text-[11px] mb-6">BE THE FIRST TO WRITE ONE!</p>
              <Link href="/posts/new">
                <button className="nes-btn nes-btn-success text-xs">
                  + CREATE POST
                </button>
              </Link>
            </motion.div>
          ) : (
            <>
              <div className="grid md:grid-cols-3 gap-6">
                {posts.map((post, index) => (
                  <motion.article
                    key={post.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.1 }}
                    className="pixel-card overflow-hidden hover:scale-105 transition-transform"
                  >
                    <div className={`h-40 ${
                      index % 3 === 0 ? 'bg-[rgb(var(--primary))]' : 
                      index % 3 === 1 ? 'bg-[rgb(var(--secondary))]' : 
                      'bg-[rgb(var(--accent))]'
                    } flex items-center justify-center`}>
                      <span className="text-4xl">{index % 3 === 0 ? '🎮' : index % 3 === 1 ? '🕹️' : '👾'}</span>
                    </div>
                    <div className="p-4">
                      <div className="flex items-center gap-2 text-[10px] text-[rgb(var(--muted-foreground))] mb-3">
                        <span className="px-2 py-1 bg-[rgb(var(--primary))] text-[rgb(var(--primary-foreground))]">
                          REVIEW
                        </span>
                        <span>{new Date(post.createdAt!).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" })}</span>
                      </div>
                      <h3 className="text-[13px] font-bold text-[rgb(var(--foreground))] mb-3 leading-snug line-clamp-2">
                        {post.title}
                      </h3>
                      <p className="text-[10px] text-[rgb(var(--muted-foreground))] mb-4 leading-loose line-clamp-3">
                        {post.content.substring(0, 100)}...
                      </p>
                      <div className="flex items-center gap-3 pt-4 mt-auto" style={{ borderTop: `4px solid rgb(var(--border))` }}>
                        <div className="w-10 h-10 bg-[rgb(var(--secondary))] border-4 border-[rgb(var(--foreground))] flex items-center justify-center text-xs flex-shrink-0 font-bold">
                          A
                        </div>
                        <div className="flex flex-col justify-center flex-grow">
                          <div className="text-[10px] text-[rgb(var(--foreground))] font-bold leading-none mb-1">PLAYER ONE</div>
                          <div className="text-[9px] text-[rgb(var(--muted-foreground))] leading-none">⏱ 5 MIN READ</div>
                        </div>
                      </div>
                    </div>
                  </motion.article>
                ))}
              </div>
              
              {/* Pagination */}
              {pages > 1 && (
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex justify-center gap-4 mt-12"
                >
                  <button
                    onClick={() => setPage(p => Math.max(1, p - 1))}
                    disabled={page === 1}
                    className="nes-btn text-xs disabled:opacity-50"
                  >
                    ← PREV
                  </button>
                  <span className="px-6 py-3 text-xs font-bold flex items-center text-[rgb(var(--foreground))] bg-[rgb(var(--muted))] border-4 border-[rgb(var(--border))]">
                    PAGE {page} / {pages}
                  </span>
                  <button
                    onClick={() => setPage(p => Math.min(pages, p + 1))}
                    disabled={page === pages}
                    className="nes-btn text-xs disabled:opacity-50"
                  >
                    NEXT →
                  </button>
                </motion.div>
              )}
            </>
          )}
        </div>
      </main>
      
      <footer className="border-t-4 border-[rgb(var(--border))] py-8">
        <div className="container-retro text-center text-[10px] text-[rgb(var(--muted-foreground))]">
          © 2026 RETRO GAMING BLOG
        </div>
      </footer>
    </div>
  )
}
