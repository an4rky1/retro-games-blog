"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import { Post } from "@/entities/post"

interface User {
  id: number
  email: string
  name: string | null
  role: string
}

export default function DashboardPage() {
  const [user, setUser] = useState<User | null>(null)
  const [posts, setPosts] = useState<Post[]>([])
  const [loading, setLoading] = useState(true)
  const [stats, setStats] = useState({ total: 0, published: 0, drafts: 0 })
  const router = useRouter()

  useEffect(() => {
    fetchDashboard()
  }, [])

  const fetchDashboard = async () => {
    try {
      // Fetch user profile
      const profileRes = await fetch("/api/profile")
      if (profileRes.ok) {
        const profileData = await profileRes.json()
        setUser(profileData.user)
      } else {
        router.push("/login")
        return
      }

      // Fetch user posts
      const postsRes = await fetch("/api/posts/my")
      if (postsRes.ok) {
        const postsData = await postsRes.json()
        setPosts(postsData.posts)
        setStats({
          total: postsData.posts.length,
          published: postsData.posts.filter((p: Post) => p.published).length,
          drafts: postsData.posts.filter((p: Post) => !p.published).length,
        })
      }
    } catch (error) {
      console.error("Dashboard error:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" })
    router.push("/")
  }

  const handleDelete = async (id: number) => {
    if (!confirm("DELETE THIS POST?")) return

    try {
      await fetch(`/api/posts/${id}`, { method: "DELETE" })
      setPosts(posts.filter(p => p.id !== id))
    } catch (error) {
      console.error("Delete error:", error)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col bg-[rgb(var(--background))]">
        <Header user={user} onLogout={handleLogout} />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <div className="text-6xl mb-4 animate-pulse">⏳</div>
            <p className="text-[11px] text-[rgb(var(--muted-foreground))] blink">LOADING...</p>
          </div>
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col bg-[rgb(var(--background))]">
      <Header user={user} onLogout={handleLogout} />

      <main className="flex-1 py-12">
        <div className="container-retro">
          {/* Welcome Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <div className="text-6xl mb-4">👾</div>
            <h1 className="text-2xl font-bold text-[rgb(var(--accent))] text-glow mb-2">
              WELCOME BACK, {user?.name?.toUpperCase() || "PLAYER ONE"}
            </h1>
            <p className="text-[11px] text-[rgb(var(--muted-foreground))]">
              LEVEL {user?.role?.toUpperCase() || "USER"}
            </p>
          </motion.div>

          {/* Stats Cards */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="grid md:grid-cols-3 gap-6 mb-12"
          >
            <div className="pixel-card p-6 text-center">
              <div className="text-4xl mb-2">📊</div>
              <div className="text-2xl font-bold text-[rgb(var(--primary))] text-glow mb-1">{stats.total}</div>
              <div className="text-[11px] text-[rgb(var(--muted-foreground))]">TOTAL POSTS</div>
            </div>
            <div className="pixel-card p-6 text-center">
              <div className="text-4xl mb-2">✅</div>
              <div className="text-2xl font-bold text-[rgb(var(--nes-green))] text-glow mb-1">{stats.published}</div>
              <div className="text-[11px] text-[rgb(var(--muted-foreground))]">PUBLISHED</div>
            </div>
            <div className="pixel-card p-6 text-center">
              <div className="text-4xl mb-2">📝</div>
              <div className="text-2xl font-bold text-[rgb(var(--nes-yellow))] text-glow mb-1">{stats.drafts}</div>
              <div className="text-[11px] text-[rgb(var(--muted-foreground))]">DRAFTS</div>
            </div>
          </motion.div>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex justify-center gap-4 mb-12"
          >
            <Link href="/posts/new">
              <button className="nes-btn nes-btn-primary text-sm">
                ➕ NEW POST
              </button>
            </Link>
            <Link href="/profile">
              <button className="nes-btn nes-btn-secondary text-sm">
                👤 PROFILE
              </button>
            </Link>
          </motion.div>

          {/* Posts List */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <h2 className="text-lg font-bold text-[rgb(var(--foreground))] mb-6 text-center">
              🎮 YOUR QUESTS
            </h2>

            {posts.length === 0 ? (
              <div className="pixel-card p-12 text-center">
                <div className="text-6xl mb-4">📭</div>
                <p className="text-[11px] text-[rgb(var(--muted-foreground))] mb-4">
                  NO POSTS YET
                </p>
                <Link href="/posts/new">
                  <button className="nes-btn nes-btn-success text-xs">
                    CREATE FIRST POST
                  </button>
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                {posts.map((post) => (
                  <motion.div
                    key={post.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="pixel-card p-4 flex items-center justify-between"
                  >
                    <div className="flex items-center gap-4 flex-1">
                      <div className={`w-4 h-4 ${post.published ? 'bg-[rgb(var(--nes-green))]' : 'bg-[rgb(var(--nes-yellow))]'}`}></div>
                      <div className="flex-1">
                        <h3 className="text-xs font-bold text-[rgb(var(--foreground))] mb-1">
                          {post.title}
                        </h3>
                        <p className="text-[10px] text-[rgb(var(--muted-foreground))]">
                          {new Date(post.createdAt!).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" })}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`px-3 py-1 text-[9px] ${
                        post.published
                          ? 'bg-[rgb(var(--nes-green))] text-[rgb(var(--background))]'
                          : 'bg-[rgb(var(--nes-yellow))] text-[rgb(var(--background))]'
                      }`}>
                        {post.published ? "PUBLISHED" : "DRAFT"}
                      </span>
                      <Link href={`/posts/${post.id}`} className="text-[10px] text-[rgb(var(--accent))] hover:underline">
                        VIEW
                      </Link>
                      <Link href={`/dashboard/posts/${post.id}/edit`} className="text-[10px] text-[rgb(var(--accent))] hover:underline">
                        EDIT
                      </Link>
                      <button
                        onClick={() => handleDelete(post.id)}
                        className="text-[10px] text-[rgb(var(--nes-red))] hover:underline"
                      >
                        DELETE
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </motion.div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t-4 border-[rgb(var(--border))] py-8">
        <div className="container-retro text-center text-[10px] text-[rgb(var(--muted-foreground))]">
          © 2026 RETRO GAMING BLOG • GAME ON!
        </div>
      </footer>
    </div>
  )
}

// Header Component
function Header({ user, onLogout }: { user: User | null; onLogout: () => void }) {
  return (
    <header className="border-b-4 border-[rgb(var(--border))] bg-[rgb(var(--background))]">
      <div className="container-retro">
        <div className="h-16 flex items-center justify-between py-4">
          <Link href="/" className="flex items-center gap-3">
            <span className="text-3xl">👾</span>
            <span className="text-sm font-bold text-[rgb(var(--accent))]">RETRO GAMING</span>
          </Link>
          <div className="flex items-center gap-4">
            {user && (
              <>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-[rgb(var(--secondary))] border-2 border-[rgb(var(--foreground))] flex items-center justify-center text-[11px] font-bold">
                    {user.name?.[0]?.toUpperCase() || user.email[0].toUpperCase()}
                  </div>
                  <span className="text-[11px] text-[rgb(var(--muted-foreground))]">
                    {user.name || user.email}
                  </span>
                </div>
                <button
                  onClick={onLogout}
                  className="text-[11px] text-[rgb(var(--nes-red))] hover:underline"
                >
                  LOGOUT
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}
