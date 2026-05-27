"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import { User } from "@/entities/user"
import { Header } from "@/widgets/header"

export default function ProfilePage() {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const [editing, setEditing] = useState(false)
  const [name, setName] = useState("")
  
  useEffect(() => {
    fetchProfile()
  }, [])
  
  const fetchProfile = async () => {
    try {
      const res = await fetch("/api/profile")
      if (res.ok) {
        const data = await res.json()
        setUser(data.user)
        setName(data.user.name || "")
      }
    } catch (error) {
      console.error("Failed to fetch profile:", error)
    } finally {
      setLoading(false)
    }
  }
  
  const handleUpdate = async () => {
    try {
      const res = await fetch("/api/profile", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name }),
      })
      
      if (res.ok) {
        const data = await res.json()
        setUser(data.user)
        setEditing(false)
      }
    } catch (error) {
      console.error("Failed to update profile:", error)
    }
  }
  
  if (loading) {
    return (
      <div className="min-h-screen flex flex-col bg-[rgb(var(--background))]">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <div className="text-6xl mb-4 animate-pulse">⏳</div>
            <p className="text-[11px] text-[rgb(var(--muted-foreground))] blink">LOADING PROFILE...</p>
          </div>
        </main>
      </div>
    )
  }
  
  if (!user) {
    return (
      <div className="min-h-screen flex flex-col bg-[rgb(var(--background))]">
        <Header />
        <main className="flex-1 flex items-center justify-center p-4">
          <div className="pixel-card p-12 text-center max-w-md w-full">
            <div className="text-6xl mb-4">🔒</div>
            <p className="text-[11px] text-[rgb(var(--muted-foreground))] mb-6 blink">ACCESS DENIED</p>
            <Link href="/login">
              <button className="nes-btn nes-btn-primary text-sm">
                LOGIN TO CONTINUE
              </button>
            </Link>
          </div>
        </main>
      </div>
    )
  }
  
  return (
    <div className="min-h-screen flex flex-col bg-[rgb(var(--background))]">
      <Header />
      
      <main className="flex-1 py-12">
        <div className="container-retro">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <div className="text-6xl mb-4">👤</div>
            <h1 className="text-2xl font-bold text-[rgb(var(--accent))] text-glow mb-2">
              PLAYER PROFILE
            </h1>
            <p className="text-[11px] text-[rgb(var(--muted-foreground))]">
              VIEW YOUR GAME STATS
            </p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="max-w-lg mx-auto pixel-card p-8"
          >
            {/* Email */}
            <div className="mb-8">
              <label className="block text-[11px] text-[rgb(var(--muted-foreground))] mb-2">
                📧 EMAIL
              </label>
              <p className="text-base text-[rgb(var(--foreground))]">
                {user.email}
              </p>
            </div>
            
            {/* Name */}
            <div className="mb-8">
              <label className="block text-[11px] text-[rgb(var(--muted-foreground))] mb-2">
                🏷️ NAME
              </label>
              {editing ? (
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-[rgb(var(--background))] border-4 border-[rgb(var(--border))] text-[rgb(var(--foreground))] text-sm px-3 py-3 focus:border-[rgb(var(--primary))] focus:outline-none"
                  placeholder="ENTER YOUR NAME"
                />
              ) : (
                <p className="text-base text-[rgb(var(--foreground))]">
                  {user.name || "NOT SET"}
                </p>
              )}
            </div>
            
            {/* Role */}
            <div className="mb-8">
              <label className="block text-[11px] text-[rgb(var(--muted-foreground))] mb-2">
                🎮 ROLE
              </label>
              <p className="text-base text-[rgb(var(--foreground))] capitalize">
                {user.role}
              </p>
            </div>
            
            {/* Actions */}
            <div className="flex gap-4 justify-center">
              {editing ? (
                <>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleUpdate}
                    className="nes-btn nes-btn-primary text-sm"
                  >
                    💾 SAVE
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setEditing(false)}
                    className="nes-btn text-sm"
                  >
                    ❌ CANCEL
                  </motion.button>
                </>
              ) : (
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setEditing(true)}
                  className="nes-btn text-sm"
                >
                  ✏️ EDIT PROFILE
                </motion.button>
              )}
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  )
}
