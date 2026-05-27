"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import { Post } from "@/entities/post"

interface PostsResponse {
  posts: Post[]
  pagination: { page: number; limit: number; total: number; pages: number }
}

export default function PostsPage() {
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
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
    <div className="min-h-screen flex flex-col bg-[rgb(var(--background))] relative">
      {/* Animated background pixels — only on client */}
      {mounted && (
        <div className="fixed inset-0 overflow-hidden pointer-events-none">
          {Array.from({ length: 20 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-[2px] h-[2px] bg-[rgb(var(--foreground))]"
              style={{ left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%` }}
              animate={{ opacity: [0.15, 0.6, 0.15] }}
              transition={{ duration: 2 + Math.random() * 3, repeat: Infinity, delay: Math.random() * 2 }}
            />
          ))}
        </div>
      )}

      {/* Compact Header */}
      <header className="relative z-10 border-b-4 border-[rgb(var(--border))] bg-[rgb(var(--background))]/95">
        <div className="container-retro">
          <div className="h-14 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-3 group">
              <motion.span
                className="text-2xl"
                animate={{ y: [0, -2, 0] }}
                transition={{ duration: 0.5, repeat: Infinity, repeatType: "reverse" }}
              >
                👾
              </motion.span>
              <span className="text-sm font-bold tracking-wider text-[rgb(var(--accent))] group-hover:text-glow transition-all" style={{ fontFamily: '"Press Start 2P", cursive' }}>
                RETRO GAMING
              </span>
            </Link>
            <Link
              href="/login"
              className="text-xs text-[rgb(var(--muted-foreground))] hover:text-[rgb(var(--accent))] transition-colors"
              style={{ fontFamily: '"Press Start 2P", cursive' }}
            >
              LOGIN
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1 relative z-10">
        <div className="container-retro py-8">
          {/* Title Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-8"
          >
            <div className="text-4xl mb-3">📖</div>
            <h1 className="text-2xl font-bold text-[rgb(var(--accent))] text-glow mb-1">
              GAME LIBRARY
            </h1>
            <p className="text-sm text-[rgb(var(--muted-foreground))]" style={{ fontFamily: '"VT323", monospace' }}>
              BROWSE OUR COLLECTION OF RETRO GAMING ARTICLES
            </p>
          </motion.div>

          {/* Loading State */}
          {loading ? (
            <div className="grid md:grid-cols-3 gap-5">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="pixel-card animate-pulse overflow-hidden">
                  <div className="h-36 bg-[rgb(var(--border))]"></div>
                  <div className="p-4 space-y-3">
                    <div className="h-3 w-20 bg-[rgb(var(--border))]"></div>
                    <div className="h-4 w-full bg-[rgb(var(--border))]"></div>
                    <div className="h-3 w-3/4 bg-[rgb(var(--border))]"></div>
                  </div>
                </div>
              ))}
            </div>
          ) : posts.length === 0 ? (
            /* Empty State */
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-16"
            >
              <div className="text-6xl mb-4">📭</div>
              <p className="text-base text-[rgb(var(--foreground))] mb-2" style={{ fontFamily: '"VT323", monospace' }}>NO POSTS YET</p>
              <p className="text-sm text-[rgb(var(--muted-foreground))] mb-6" style={{ fontFamily: '"VT323", monospace' }}>BE THE FIRST TO WRITE ONE!</p>
              <Link href="/posts/new">
                <button className="nes-btn nes-btn-success text-sm">
                  + CREATE POST
                </button>
              </Link>
            </motion.div>
          ) : (
            <>
              {/* Posts Grid */}
              <div className="grid md:grid-cols-3 gap-5">
                {posts.map((post, index) => (
                  <motion.article
                    key={post.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.08 }}
                  >
                    <Link href={`/posts/${post.id}`} className="block no-underline hover:no-underline group">
                      <div className="pixel-card overflow-hidden hover:scale-[1.03] transition-transform">
                        <div className={`h-36 ${
                          index % 3 === 0 ? 'bg-[rgb(var(--primary))]' :
                          index % 3 === 1 ? 'bg-[rgb(var(--secondary))]' :
                          'bg-[rgb(var(--accent))]'
                        } flex items-center justify-center relative`}>
                          <span className="text-4xl group-hover:scale-110 transition-transform">{
                            index % 3 === 0 ? '🎮' : index % 3 === 1 ? '🕹️' : '👾'
                          }</span>
                          <div className="absolute top-2 left-2 px-2 py-1 bg-[rgb(var(--background))]/80 text-[10px] font-bold" style={{ fontFamily: '"Press Start 2P", cursive' }}>
                            REVIEW
                          </div>
                        </div>
                        <div className="p-4">
                          <h3 className="text-sm font-bold text-[rgb(var(--foreground))] mb-2 leading-snug line-clamp-2 group-hover:text-[rgb(var(--accent))] transition-colors">
                            {post.title}
                          </h3>
                          <p className="text-xs text-[rgb(var(--muted-foreground))] mb-3 leading-relaxed line-clamp-2" style={{ fontFamily: '"VT323", monospace' }}>
                            {post.content.substring(0, 120)}...
                          </p>
                          <div className="flex items-center justify-between pt-3" style={{ borderTop: `2px solid rgb(var(--border))` }}>
                            <span className="text-[10px] text-[rgb(var(--muted-foreground))]" style={{ fontFamily: '"VT323", monospace' }}>
                              {new Date(post.createdAt!).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" })}
                            </span>
                            <span className="text-[10px] text-[rgb(var(--accent))] font-bold" style={{ fontFamily: '"VT323", monospace' }}>
                              READ →
                            </span>
                          </div>
                        </div>
                      </div>
                    </Link>
                  </motion.article>
                ))}
              </div>

              {/* Pagination */}
              {pages > 1 && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex justify-center items-center gap-4 mt-10"
                >
                  <button
                    onClick={() => setPage(p => Math.max(1, p - 1))}
                    disabled={page === 1}
                    className="nes-btn text-sm disabled:opacity-50"
                  >
                    ← PREV
                  </button>
                  <span className="px-5 py-2 text-sm font-bold text-[rgb(var(--foreground))] bg-[rgb(var(--muted))] border-4 border-[rgb(var(--border))]" style={{ fontFamily: '"Press Start 2P", cursive' }}>
                    {page}/{pages}
                  </span>
                  <button
                    onClick={() => setPage(p => Math.min(pages, p + 1))}
                    disabled={page === pages}
                    className="nes-btn text-sm disabled:opacity-50"
                  >
                    NEXT →
                  </button>
                </motion.div>
              )}
            </>
          )}
        </div>
      </main>

      {/* Compact Footer */}
      <footer className="relative z-10 border-t-4 border-[rgb(var(--border))] bg-[rgb(var(--background))]/95 py-3">
        <div className="container-retro text-center">
          <p className="text-xs text-[rgb(var(--muted-foreground))] tracking-wider" style={{ fontFamily: '"Press Start 2P", cursive' }}>
            © RETRO GAMING BLOG
            <span className="ml-2 inline-block w-2 h-4 bg-[rgb(var(--accent))] blink align-middle"></span>
          </p>
        </div>
      </footer>
    </div>
  )
}
