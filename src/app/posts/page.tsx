"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import { Post } from "@/entities/post"
import { Header } from "@/widgets/header"
import { PageTransition, StaggerContainer, listItemVariants } from "@/shared/ui/page-transition"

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
    <PageTransition className="min-h-screen flex flex-col bg-gradient-to-b from-white via-indigo-50/30 to-white">
      <Header />
      
      <main className="flex-1 py-12">
        <div className="container-symmetric">
          <div className="max-w-6xl mx-auto">
            {/* Header - Centered */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-center mb-12"
            >
              <h1 className="text-4xl sm:text-5xl font-bold mb-4 text-foreground">
                All Posts
              </h1>
              <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
                Discover stories, thinking, and expertise from writers on any topic.
              </p>
            </motion.div>
            
            {loading ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <div key={i} className="rounded-3xl overflow-hidden border border-border/50 bg-white">
                    <div className="h-52 bg-gradient-to-br from-muted to-muted/50 animate-shimmer"></div>
                    <div className="p-6 space-y-4">
                      <div className="h-4 w-24 bg-muted rounded-full animate-shimmer"></div>
                      <div className="h-6 w-full bg-muted rounded-full animate-shimmer"></div>
                      <div className="h-4 w-3/4 bg-muted rounded-full animate-shimmer"></div>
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
                <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-muted flex items-center justify-center">
                  <svg className="w-12 h-12 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                  </svg>
                </div>
                <p className="text-xl font-semibold text-foreground mb-2">No posts yet</p>
                <p className="text-foreground/60 mb-6">Be the first to write one!</p>
                <Link href="/posts/new">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-6 py-3 bg-primary text-primary-foreground rounded-xl font-semibold shadow-lg hover:shadow-glow transition-all"
                  >
                    Create Post
                  </motion.button>
                </Link>
              </motion.div>
            ) : (
              <>
                <StaggerContainer>
                  <motion.div 
                    variants={{
                      hidden: { opacity: 0 },
                      visible: {
                        opacity: 1,
                        transition: { staggerChildren: 0.1 }
                      }
                    }}
                    className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
                  >
                    {posts.map((post, index) => (
                      <motion.article
                        key={post.id}
                        variants={{
                          hidden: { opacity: 0, y: 30 },
                          visible: { 
                            opacity: 1, 
                            y: 0,
                            transition: { duration: 0.5, ease: "easeOut" }
                          }
                        }}
                        className="group rounded-3xl overflow-hidden bg-white border border-border/50 card-hover flex flex-col h-full shadow-sm hover:shadow-xl transition-all duration-500"
                      >
                        <div className={`h-52 bg-gradient-to-br relative overflow-hidden ${
                          index % 6 === 0 ? 'from-indigo-400 via-purple-400 to-pink-400' : 
                          index % 6 === 1 ? 'from-cyan-400 via-blue-400 to-indigo-400' : 
                          index % 6 === 2 ? 'from-amber-400 via-orange-400 to-pink-400' :
                          index % 6 === 3 ? 'from-emerald-400 via-teal-400 to-cyan-400' :
                          index % 6 === 4 ? 'from-rose-400 via-pink-400 to-purple-400' :
                          'from-violet-400 via-purple-400 to-indigo-400'
                        }`}>
                          <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors duration-500"></div>
                        </div>
                        <div className="p-6 flex-1 flex flex-col">
                          <div className="flex items-center gap-3 text-xs text-foreground/60 mb-4">
                            <span className="px-3 py-1 rounded-full bg-primary/10 text-primary font-medium">Technology</span>
                            <span>·</span>
                            <span>{new Date(post.createdAt!).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}</span>
                          </div>
                          <h3 className="text-xl font-bold mb-3 line-clamp-2 group-hover:text-primary transition-colors text-foreground">
                            {post.title}
                          </h3>
                          <p className="text-foreground/70 text-sm line-clamp-3 mb-4 leading-relaxed flex-1">
                            {post.content}
                          </p>
                          <div className="flex items-center gap-3 pt-4 border-t border-border/50">
                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-purple-600 flex items-center justify-center text-primary-foreground font-bold text-sm flex-shrink-0">
                              A
                            </div>
                            <div>
                              <div className="text-sm font-medium text-foreground">Author</div>
                              <div className="text-xs text-foreground/60">5 min read</div>
                            </div>
                          </div>
                        </div>
                      </motion.article>
                    ))}
                  </motion.div>
                </StaggerContainer>
                
                {/* Pagination - Centered */}
                {pages > 1 && (
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="flex justify-center gap-4 mt-12"
                  >
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setPage(p => Math.max(1, p - 1))}
                      disabled={page === 1}
                      className="px-6 py-3 border-2 border-border rounded-xl hover:border-primary hover:bg-primary/5 disabled:opacity-50 disabled:cursor-not-allowed transition-all font-medium text-foreground"
                    >
                      ← Previous
                    </motion.button>
                    <span className="px-6 py-3 text-sm font-medium flex items-center text-foreground bg-white rounded-xl border border-border">
                      Page {page} of {pages}
                    </span>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setPage(p => Math.min(pages, p + 1))}
                      disabled={page === pages}
                      className="px-6 py-3 border-2 border-border rounded-xl hover:border-primary hover:bg-primary/5 disabled:opacity-50 disabled:cursor-not-allowed transition-all font-medium text-foreground"
                    >
                      Next →
                    </motion.button>
                  </motion.div>
                )}
              </>
            )}
          </div>
        </div>
      </main>
      
      <footer className="border-t py-8 bg-white/50">
        <div className="container-symmetric text-center text-sm text-foreground/60">
          © 2026 Blog Platform. All rights reserved.
        </div>
      </footer>
    </PageTransition>
  )
}
