"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import { authApi } from "@/features/auth-by-email"
import { loginSchema, type LoginInput } from "@/features/auth-by-email/model/auth-schema"

export default function LoginPage() {
  const [formData, setFormData] = useState<LoginInput>({ email: "", password: "" })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setErrors({})

    try {
      const validated = loginSchema.parse(formData)
      await authApi.login(validated)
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
    <div className="min-h-screen flex flex-col bg-[rgb(var(--background))]">
      {/* Header */}
      <header className="border-b-4 border-[rgb(var(--border))] bg-[rgb(var(--background))]">
        <div className="container-retro">
          <div className="h-16 flex items-center justify-between py-4">
            <Link href="/" className="flex items-center gap-3">
              <span className="text-3xl">👾</span>
              <span className="text-sm font-bold text-[rgb(var(--accent))]">RETRO GAMING</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center py-12">
        <div className="container-retro">
          <div className="max-w-md mx-auto">
            {/* Title */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center mb-8"
            >
              <div className="text-5xl mb-4 animate-pulse">🎮</div>
              <h1 className="text-2xl font-bold text-[rgb(var(--accent))] text-glow mb-2">
                PLAYER LOGIN
              </h1>
              <p className="text-[12px] text-[rgb(var(--muted-foreground))] blink">
                INSERT YOUR CREDENTIALS
              </p>
            </motion.div>

            {/* Form Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="pixel-card p-6"
            >
              {errors.root && (
                <div className="mb-4 p-3 bg-[rgb(var(--nes-red))]/20 border-2 border-[rgb(var(--nes-red))] text-[rgb(var(--destructive-foreground))] text-[11px] leading-relaxed">
                  ⚠️ {errors.root}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Email Field */}
                <div>
                  <label htmlFor="email" className="block text-[11px] text-[rgb(var(--muted-foreground))] mb-2">
                    EMAIL
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-[rgb(var(--background))] border-4 border-[rgb(var(--border))] text-[rgb(var(--foreground))] text-xs px-3 py-3 focus:border-[rgb(var(--primary))] focus:outline-none"
                    placeholder="player@retro.com"
                  />
                  {errors.email && (
                    <p className="text-[10px] text-[rgb(var(--destructive))] mt-1">⚠️ {errors.email}</p>
                  )}
                </div>

                {/* Password Field */}
                <div>
                  <label htmlFor="password" className="block text-[11px] text-[rgb(var(--muted-foreground))] mb-2">
                    PASSWORD
                  </label>
                  <input
                    id="password"
                    type="password"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    className="w-full bg-[rgb(var(--background))] border-4 border-[rgb(var(--border))] text-[rgb(var(--foreground))] text-xs px-3 py-3 focus:border-[rgb(var(--primary))] focus:outline-none"
                    placeholder="••••••••"
                  />
                  {errors.password && (
                    <p className="text-[10px] text-[rgb(var(--destructive))] mt-1">⚠️ {errors.password}</p>
                  )}
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full nes-btn nes-btn-primary text-sm disabled:opacity-50 mt-6"
                >
                  {loading ? "LOADING..." : "PRESS START"}
                </button>
              </form>

              {/* Extra Links */}
              <div className="mt-4 text-center">
                <Link href="/forgot-password" className="text-[10px] text-[rgb(var(--muted-foreground))] hover:text-[rgb(var(--accent))]">
                  FORGOT PASSWORD?
                </Link>
              </div>
            </motion.div>

            {/* Register Link */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-center mt-6"
            >
              <p className="text-[11px] text-[rgb(var(--muted-foreground))]">
                NEW PLAYER?{" "}
                <Link href="/register" className="text-[rgb(var(--accent))] hover:underline">
                  CREATE ACCOUNT
                </Link>
              </p>
            </motion.div>

            {/* Demo Credentials */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="pixel-card p-4 mt-8"
            >
              <p className="text-[10px] text-[rgb(var(--muted-foreground))] text-center mb-2">
                🎯 DEMO CREDENTIALS
              </p>
              <div className="text-[10px] text-[rgb(var(--foreground))] text-center leading-loose">
                EMAIL: demo@retro.com<br/>
                PASSWORD: demo123
              </div>
            </motion.div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t-4 border-[rgb(var(--border))] py-8">
        <div className="container-retro text-center text-[10px] text-[rgb(var(--muted-foreground))]">
          © 2026 RETRO GAMING BLOG • PRESS START TO CONTINUE
        </div>
      </footer>
    </div>
  )
}
