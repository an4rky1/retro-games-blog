"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import { Input } from "@/shared/ui/input"
import { Button } from "@/shared/ui/button"

export function SearchBar() {
  const [query, setQuery] = useState("")
  const router = useRouter()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (query.trim()) {
      router.push(`/search?q=${encodeURIComponent(query)}`)
    }
  }

  return (
    <motion.form 
      onSubmit={handleSubmit}
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4 }}
      className="relative group"
    >
      <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none">
        <svg className="w-5 h-5 text-muted-foreground group-focus-within:text-primary transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      </div>
      <Input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search articles, topics, authors..."
        className="pl-14 pr-36 h-14 rounded-2xl border-2 bg-white/80 backdrop-blur-sm focus:border-primary transition-all duration-300 shadow-md hover:shadow-lg focus:shadow-xl focus:shadow-primary/20"
      />
      <motion.div 
        className="absolute right-2 top-2 bottom-2"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        <Button 
          type="submit" 
          className="h-full px-8 rounded-xl bg-primary hover:bg-primary/90 transition-all duration-300 shadow-md hover:shadow-lg"
        >
          Search
        </Button>
      </motion.div>
    </motion.form>
  )
}
