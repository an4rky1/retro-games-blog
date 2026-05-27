"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import { authApi } from "@/features/auth-by-email"
import { registerSchema, type RegisterInput } from "@/features/auth-by-email/model/auth-schema"

function PixelStars() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {[...Array(30)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-[3px] h-[3px] bg-[rgb(var(--foreground))]"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{ opacity: [0.2, 0.8, 0.2] }}
          transition={{
            duration: 2 + Math.random() * 3,
            repeat: Infinity,
            delay: Math.random() * 2,
          }}
        />
      ))}
    </div>
  )
}

export default function RegisterPage() {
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
    <div className="min-h-screen flex flex-col bg-[rgb(var(--background))] relative">
      <PixelStars />

      {/* Header */}
      <header className="border-b-4 border-[rgb(var(--border))] bg-[rgb(var(--background))]/90 relative z-10">
        <div className="container-retro">
          <div className="h-20 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-4 group">
              <motion.span
                className="text-4xl"
                animate={{ y: [0, -3, 0] }}
                transition={{ duration: 0.6, repeat: Infinity, repeatType: "reverse" }}
              >
                👾
              </motion.span>
              <span className="text-lg font-bold text-[rgb(var(--accent))] group-hover:text-glow transition-all">
                RETRO GAMING
              </span>
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center py-12 relative z-10">
        <div className="container-retro w-full">
          <div className="max-w-xl mx-auto px-4">
            {/* Title Section */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center mb-12"
            >
              <motion.div
                className="text-8xl mb-6"
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                🎮
              </motion.div>
              <h1 className="text-4xl sm:text-5xl font-bold text-[rgb(var(--accent))] text-glow mb-4 leading-tight">
                INSERT COIN
              </h1>
              <p className="text-xl text-[rgb(var(--muted-foreground))]" style={{ fontFamily: '"VT323", monospace' }}>
                CREATE YOUR ACCOUNT
              </p>
            </motion.div>

            {/* Form Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="pixel-card p-8 sm:p-10"
            >
              {errors.root && (
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="mb-6 p-4 bg-[rgb(var(--nes-red))]/20 border-2 border-[rgb(var(--nes-red))] text-sm leading-relaxed text-[rgb(var(--destructive-foreground))]"
                >
                  ⚠️ {errors.root}
                </motion.div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name Field */}
                <div>
                  <label htmlFor="name" className="block text-lg text-[rgb(var(--muted-foreground))] mb-3" style={{ fontFamily: '"VT323", monospace' }}>
                    👤 PLAYER NAME
                  </label>
                  <input
                    id="name"
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-[rgb(var(--background))] border-4 border-[rgb(var(--border))] text-[rgb(var(--foreground))] text-lg px-5 py-4 focus:border-[rgb(var(--primary))] focus:outline-none focus:text-glow transition-all placeholder:text-[rgb(var(--muted-foreground))]"
                    placeholder="Enter your name"
                    style={{ fontFamily: '"VT323", monospace' }}
                  />
                  {errors.name && (
                    <motion.p
                      initial={{ opacity: 0, y: -5 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-sm text-[rgb(var(--destructive))] mt-2"
                    >
                      ⚠️ {errors.name}
                    </motion.p>
                  )}
                </div>

                {/* Email Field */}
                <div>
                  <label htmlFor="email" className="block text-lg text-[rgb(var(--muted-foreground))] mb-3" style={{ fontFamily: '"VT323", monospace' }}>
                    📧 EMAIL
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-[rgb(var(--background))] border-4 border-[rgb(var(--border))] text-[rgb(var(--foreground))] text-lg px-5 py-4 focus:border-[rgb(var(--primary))] focus:outline-none focus:text-glow transition-all placeholder:text-[rgb(var(--muted-foreground))]"
                    placeholder="player@retro.com"
                    style={{ fontFamily: '"VT323", monospace' }}
                  />
                  {errors.email && (
                    <motion.p
                      initial={{ opacity: 0, y: -5 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-sm text-[rgb(var(--destructive))] mt-2"
                    >
                      ⚠️ {errors.email}
                    </motion.p>
                  )}
                </div>

                {/* Password Field */}
                <div>
                  <label htmlFor="password" className="block text-lg text-[rgb(var(--muted-foreground))] mb-3" style={{ fontFamily: '"VT323", monospace' }}>
                    🔑 PASSWORD
                  </label>
                  <input
                    id="password"
                    type="password"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    className="w-full bg-[rgb(var(--background))] border-4 border-[rgb(var(--border))] text-[rgb(var(--foreground))] text-lg px-5 py-4 focus:border-[rgb(var(--primary))] focus:outline-none focus:text-glow transition-all placeholder:text-[rgb(var(--muted-foreground))]"
                    placeholder="••••••••"
                    style={{ fontFamily: '"VT323", monospace' }}
                  />
                  {errors.password && (
                    <motion.p
                      initial={{ opacity: 0, y: -5 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-sm text-[rgb(var(--destructive))] mt-2"
                    >
                      ⚠️ {errors.password}
                    </motion.p>
                  )}
                </div>

                {/* Submit Button */}
                <motion.button
                  type="submit"
                  disabled={loading}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="w-full nes-btn nes-btn-success text-lg disabled:opacity-50 mt-8 py-4"
                >
                  {loading ? "⏳ CREATING..." : "🎮 START GAME"}
                </motion.button>
              </form>

              {/* Terms */}
              <p className="text-sm text-[rgb(var(--muted-foreground))] mt-6 text-center leading-relaxed" style={{ fontFamily: '"VT323", monospace' }}>
                BY CREATING AN ACCOUNT YOU AGREE TO OUR{" "}
                <Link href="/terms" className="text-[rgb(var(--accent))] hover:underline">
                  TERMS OF SERVICE
                </Link>{" "}
                AND{" "}
                <Link href="/privacy" className="text-[rgb(var(--accent))] hover:underline">
                  PRIVACY POLICY
                </Link>
              </p>
            </motion.div>

            {/* Login Link */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-center mt-8"
            >
              <p className="text-lg text-[rgb(var(--muted-foreground))]" style={{ fontFamily: '"VT323", monospace' }}>
                ALREADY HAVE AN ACCOUNT?{" "}
                <Link
                  href="/login"
                  className="text-[rgb(var(--accent))] hover:underline font-bold text-glow"
                >
                  LOGIN
                </Link>
              </p>
            </motion.div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t-4 border-[rgb(var(--border))] py-10 relative z-10">
        <div className="container-retro text-center">
          <p className="text-sm text-[rgb(var(--muted-foreground))]" style={{ fontFamily: '"VT323", monospace' }}>
            © 2026 RETRO GAMING BLOG
          </p>
        </div>
      </footer>
    </div>
  )
}
