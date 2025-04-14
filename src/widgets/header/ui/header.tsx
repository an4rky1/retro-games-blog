"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import { Button } from "@/shared/ui/button"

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
              className="w-12 h-12 bg-[rgb(var(--primary))] flex items-center justify-center border-4 border-[rgb(var(--foreground))]"
            >
              <span className="text-2xl">👾</span>
            </motion.div>
            <div>
              <h1 className="text-lg font-bold text-[rgb(var(--accent))] text-glow">
                RETRO GAMING
              </h1>
              <p className="text-[8px] text-[rgb(var(--muted-foreground))]">PRESS START</p>
            </div>
          </Link>
          
          {/* Navigation */}
          <nav className="flex items-center gap-4">
            {!loading && (
              <>
                {user ? (
                  <div className="flex items-center gap-4">
                    <Link href="/dashboard">
                      <span className="text-[rgb(var(--muted-foreground))] hover:text-[rgb(var(--accent))] text-xs">
                        DASHBOARD
                      </span>
                    </Link>
                    <Link href="/posts/new">
                      <button className="nes-btn nes-btn-primary text-xs">
                        + NEW POST
                      </button>
                    </Link>
                    <Link href="/profile">
                      <div className="w-10 h-10 bg-[rgb(var(--secondary))] border-4 border-[rgb(var(--foreground))] flex items-center justify-center text-[rgb(var(--secondary-foreground))] font-bold cursor-pointer hover:scale-110 transition-transform">
                        {user.name?.[0]?.toUpperCase() || user.email[0].toUpperCase()}
                      </div>
                    </Link>
                    <button 
                      onClick={handleLogout}
                      className="text-[rgb(var(--destructive))] hover:text-[rgb(var(--destructive))] text-xs underline"
                    >
                      LOGOUT
                    </button>
                  </div>
                ) : (
                  <div className="flex items-center gap-4">
                    <Link href="/login">
                      <span className="text-[rgb(var(--muted-foreground))] hover:text-[rgb(var(--accent))] text-xs">
                        LOGIN
                      </span>
                    </Link>
                    <Link href="/register">
                      <button className="nes-btn nes-btn-success text-xs">
                        INSERT COIN
                      </button>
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
