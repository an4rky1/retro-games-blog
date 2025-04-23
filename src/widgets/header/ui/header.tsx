"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { motion } from "framer-motion"

interface User {
  name: string | null
  email: string
}

export function Header() {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch("/api/profile")
      .then(res => res.ok ? res.json() : null)
      .then(data => {
        setUser(data?.user || null)
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [])

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" })
    setUser(null)
    window.location.reload()
  }

  return (
    <header className="border-b-4 border-[rgb(var(--border))] bg-[rgb(var(--background))] sticky top-0 z-50">
      <div className="container-retro">
        <div className="h-20 flex items-center justify-between py-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-4 group">
            <motion.div
              animate={{
                y: [0, -4, 0],
              }}
              transition={{
                duration: 0.5,
                repeat: Infinity,
                repeatType: "reverse"
              }}
              className="w-12 h-12 bg-[rgb(var(--primary))] flex items-center justify-center border-4 border-[rgb(var(--foreground))] shadow-lg"
            >
              <span className="text-2xl">👾</span>
            </motion.div>
            <div>
              <h1 className="text-lg font-bold text-[rgb(var(--accent))] text-glow">
                RETRO GAMING
              </h1>
              <p className="text-sm text-[rgb(var(--muted-foreground))] blink" style={{ fontFamily: '"VT323", monospace' }}>PRESS START</p>
            </div>
          </Link>

          {/* Navigation */}
          <nav className="flex items-center gap-4">
            {!loading && (
              <>
                {user ? (
                  <div className="flex items-center gap-4">
                    <Link href="/dashboard">
                      <span className="text-base text-[rgb(var(--muted-foreground))] hover:text-[rgb(var(--accent))] transition-colors" style={{ fontFamily: '"VT323", monospace' }}>
                        DASHBOARD
                      </span>
                    </Link>
                    <Link href="/posts/new">
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="nes-btn nes-btn-primary text-sm"
                      >
                        ➕ NEW POST
                      </motion.button>
                    </Link>
                    <Link href="/profile">
                      <motion.div
                        whileHover={{ scale: 1.1 }}
                        className="w-12 h-12 bg-[rgb(var(--secondary))] border-4 border-[rgb(var(--foreground))] flex items-center justify-center text-base text-[rgb(var(--secondary-foreground))] font-bold cursor-pointer"
                      >
                        {user.name?.[0]?.toUpperCase() || user.email[0].toUpperCase()}
                      </motion.div>
                    </Link>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={handleLogout}
                      className="px-4 py-2 text-sm text-[rgb(var(--nes-red))] border-2 border-[rgb(var(--nes-red))] hover:bg-[rgb(var(--nes-red))] hover:text-[rgb(var(--destructive-foreground))] transition-all font-bold"
                      style={{ fontFamily: '"Press Start 2P", cursive' }}
                    >
                      LOGOUT
                    </motion.button>
                  </div>
                ) : (
                  <div className="flex items-center gap-4">
                    <Link href="/login">
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="px-5 py-2.5 text-sm text-[rgb(var(--foreground))] border-4 border-[rgb(var(--foreground))] hover:bg-[rgb(var(--foreground))] hover:text-[rgb(var(--background))] transition-all font-bold"
                        style={{ fontFamily: '"Press Start 2P", cursive' }}
                      >
                        LOGIN
                      </motion.button>
                    </Link>
                    <Link href="/register">
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="nes-btn nes-btn-success text-sm"
                      >
                        🎮 INSERT COIN
                      </motion.button>
                    </Link>
                  </div>
                )}
              </>
            )}
          </nav>
        </div>
      </div>
    </header>
  )
}
