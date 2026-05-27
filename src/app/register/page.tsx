"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import { authApi } from "@/features/auth-by-email"
import { registerSchema, type RegisterInput } from "@/features/auth-by-email/model/auth-schema"

export default function RegisterPage() {
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  const [formData, setFormData] = useState<RegisterInput>({ email: "", password: "", name: "" })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setErrors({})

    try {
      const validated = registerSchema.parse(formData)
      await authApi.register(validated)
      router.push("/dashboard")
    } catch (error: any) {
      if (error.errors) {
        const fieldErrors: Record<string, string> = {}
        error.errors.forEach((err: any) => {
          fieldErrors[err.path[0]] = err.message
        })
        setErrors(fieldErrors)
      } else if (error.error) {
        setErrors({ root: error.error })
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="h-screen flex flex-col bg-[rgb(var(--background))] relative overflow-hidden">
      {/* Animated background pixels — only on client to avoid hydration mismatch */}
      {mounted && (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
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
          <div className="h-14 flex items-center">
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
          </div>
        </div>
      </header>

      {/* Main Content — centered, fits in remaining space */}
      <main className="flex-1 flex items-center justify-center relative z-10 min-h-0 px-4">
        <div className="w-full max-w-md">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-5"
          >
            <motion.div
              className="text-5xl mb-3"
              animate={{ scale: [1, 1.08, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              🎮
            </motion.div>
            <h1 className="text-3xl font-bold text-[rgb(var(--accent))] text-glow mb-1">
              INSERT COIN
            </h1>
            <p className="text-base text-[rgb(var(--muted-foreground))]" style={{ fontFamily: '"VT323", monospace' }}>
              CREATE YOUR ACCOUNT
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.15 }}
            className="pixel-card p-5"
          >
            {errors.root && (
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="mb-3 p-2.5 bg-[rgb(var(--nes-red))]/20 border-2 border-[rgb(var(--nes-red))] text-xs leading-relaxed"
              >
                ⚠️ {errors.root}
              </motion.div>
            )}

            <form onSubmit={handleSubmit} className="space-y-3">
              <div>
                <label htmlFor="name" className="block text-sm text-[rgb(var(--muted-foreground))] mb-1.5" style={{ fontFamily: '"VT323", monospace' }}>
                  👤 PLAYER NAME
                </label>
                <input
                  id="name"
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-[rgb(var(--background))] border-4 border-[rgb(var(--border))] text-[rgb(var(--foreground))] text-base px-4 py-3 focus:border-[rgb(var(--primary))] focus:outline-none transition-all placeholder:text-[rgb(var(--muted-foreground))]"
                  placeholder="Enter your name"
                  style={{ fontFamily: '"VT323", monospace' }}
                />
                {errors.name && (
                  <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-xs text-[rgb(var(--destructive))] mt-1">
                    ⚠️ {errors.name}
                  </motion.p>
                )}
              </div>

              <div>
                <label htmlFor="email" className="block text-sm text-[rgb(var(--muted-foreground))] mb-1.5" style={{ fontFamily: '"VT323", monospace' }}>
                  📧 EMAIL
                </label>
                <input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-[rgb(var(--background))] border-4 border-[rgb(var(--border))] text-[rgb(var(--foreground))] text-base px-4 py-3 focus:border-[rgb(var(--primary))] focus:outline-none transition-all placeholder:text-[rgb(var(--muted-foreground))]"
                  placeholder="player@retro.com"
                  style={{ fontFamily: '"VT323", monospace' }}
                />
                {errors.email && (
                  <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-xs text-[rgb(var(--destructive))] mt-1">
                    ⚠️ {errors.email}
                  </motion.p>
                )}
              </div>

              <div>
                <label htmlFor="password" className="block text-sm text-[rgb(var(--muted-foreground))] mb-1.5" style={{ fontFamily: '"VT323", monospace' }}>
                  🔑 PASSWORD
                </label>
                <input
                  id="password"
                  type="password"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className="w-full bg-[rgb(var(--background))] border-4 border-[rgb(var(--border))] text-[rgb(var(--foreground))] text-base px-4 py-3 focus:border-[rgb(var(--primary))] focus:outline-none transition-all placeholder:text-[rgb(var(--muted-foreground))]"
                  placeholder="••••••••"
                  style={{ fontFamily: '"VT323", monospace' }}
                />
                {errors.password && (
                  <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-xs text-[rgb(var(--destructive))] mt-1">
                    ⚠️ {errors.password}
                  </motion.p>
                )}
              </div>

              <motion.button
                type="submit"
                disabled={loading}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full nes-btn nes-btn-success text-sm disabled:opacity-50 mt-4 py-3.5"
              >
                {loading ? "⏳ CREATING..." : "🎮 START GAME"}
              </motion.button>
            </form>

            <p className="text-xs text-[rgb(var(--muted-foreground))] mt-3 text-center leading-relaxed" style={{ fontFamily: '"VT323", monospace' }}>
              BY CREATING YOU AGREE TO OUR{" "}
              <Link href="/terms" className="text-[rgb(var(--accent))] hover:underline">TERMS</Link>{" "}
              &amp;{" "}
              <Link href="/privacy" className="text-[rgb(var(--accent))] hover:underline">PRIVACY</Link>
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-center mt-5"
          >
            <p className="text-base text-[rgb(var(--muted-foreground))]" style={{ fontFamily: '"VT323", monospace' }}>
              ALREADY HAVE AN ACCOUNT?{" "}
              <Link href="/login" className="text-[rgb(var(--accent))] hover:underline font-bold">
                LOGIN
              </Link>
            </p>
          </motion.div>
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
