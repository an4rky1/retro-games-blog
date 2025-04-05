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
      const data = await res.json()
      setData(data)
    } catch (error) {
      console.error("Failed to fetch posts:", error)
    } finally {
      setLoading(false)
    }
  }
  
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
              <h1 className="text-4xl sm:text-5xl font-bold mb-4">
                <span className="gradient-text">All Posts</span>
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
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
            ) : data?.posts.length === 0 ? (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-12"
              >
                <p className="text-muted-foreground">No posts yet. Be the first to write one!</p>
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
                    {data?.posts.map((post, index) => (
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
                        className="group rounded-3xl overflow-hidden bg-white border border-border/50 card-hover flex flex-col h-full"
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
                          <div className="flex items-center gap-3 text-xs text-muted-foreground mb-4">
                            <span className="px-3 py-1 rounded-full bg-primary/10 text-primary font-medium">Technology</span>
                            <span>·</span>
                            <span>{new Date(post.createdAt!).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}</span>
                          </div>
                          <h3 className="text-xl font-bold mb-3 line-clamp-2 group-hover:text-primary transition-colors">
                            {post.title}
                          </h3>
                          <p className="text-muted-foreground text-sm line-clamp-3 mb-4 leading-relaxed flex-1">
                            {post.content}
                          </p>
                          <div className="flex items-center gap-3 pt-4 border-t border-border/50">
                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-purple-600 flex items-center justify-center text-primary-foreground font-bold text-sm flex-shrink-0">
                              A
                            </div>
                            <div>
                              <div className="text-sm font-medium">Author</div>
                              <div className="text-xs text-muted-foreground">5 min read</div>
                            </div>
                          </div>
                        </div>
                      </motion.article>
                    ))}
                  </motion.div>
                </StaggerContainer>
                
                {/* Pagination - Centered */}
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
                    className="px-6 py-3 border-2 border-border rounded-xl hover:border-primary hover:bg-primary/5 disabled:opacity-50 disabled:cursor-not-allowed transition-all font-medium"
                  >
                    ← Previous
                  </motion.button>
                  <span className="px-6 py-3 text-sm font-medium flex items-center">
                    Page {page} of {data?.pagination.pages || 1}
                  </span>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setPage(p => Math.min((data?.pagination.pages || 1), p + 1))}
                    disabled={page === (data?.pagination.pages || 1)}
                    className="px-6 py-3 border-2 border-border rounded-xl hover:border-primary hover:bg-primary/5 disabled:opacity-50 disabled:cursor-not-allowed transition-all font-medium"
                  >
                    Next →
                  </motion.button>
                </motion.div>
              </>
            )}
          </div>
        </div>
      </main>
      
      <footer className="border-t py-8">
        <div className="container-symmetric text-center text-sm text-muted-foreground">
          © 2026 Blog Platform. All rights reserved.
        </div>
      </footer>
    </PageTransition>
  )
}
