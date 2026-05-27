"use client"

import { Suspense, useEffect, useState } from "react"
import { useSearchParams } from "next/navigation"
import Link from "next/link"
import { Post } from "@/entities/post"
import { Header } from "@/widgets/header"

function SearchContent() {
  const searchParams = useSearchParams()
  const query = searchParams.get("q")
  const [results, setResults] = useState<Post[]>([])
  const [loading, setLoading] = useState(false)
  
  useEffect(() => {
    if (query) {
      search(query)
    }
  }, [query])
  
  const search = async (searchQuery: string) => {
    setLoading(true)
    try {
      const res = await fetch(`/api/search?q=${encodeURIComponent(searchQuery)}`)
      const data = await res.json()
      setResults(data.posts)
    } catch (error) {
      console.error("Search failed:", error)
    } finally {
      setLoading(false)
    }
  }
  
  return (
    <div className="min-h-screen flex flex-col bg-[rgb(var(--background))]">
      <Header />
      <main className="container-retro flex-1 py-8">
        <h1 className="text-glow text-3xl font-bold mb-8">
          🔍 Search Results for &quot;{query}&quot;
        </h1>
        
        {loading ? (
          <div className="blink text-lg font-bold text-[rgb(var(--accent))]">🕹️ Searching...</div>
        ) : results.length === 0 ? (
          <div className="text-lg font-bold text-[rgb(var(--muted-foreground))]">📭 No posts found</div>
        ) : (
          <div className="space-y-4">
            {results.map((post) => (
              <article key={post.id} className="pixel-card p-6">
                <Link href={`/posts/${post.id}`}>
                  <h2 className="text-base font-bold text-[rgb(var(--accent))] hover:underline">{post.title}</h2>
                </Link>
                <p className="text-sm text-[rgb(var(--muted-foreground))] mt-2 line-clamp-2">{post.content}</p>
              </article>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}

export default function SearchPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex flex-col bg-[rgb(var(--background))]">
        <Header />
        <div className="container-retro flex-1 py-8">
          <div className="blink text-lg font-bold text-[rgb(var(--accent))]">🕹️ Loading search...</div>
        </div>
      </div>
    }>
      <SearchContent />
    </Suspense>
  )
}
