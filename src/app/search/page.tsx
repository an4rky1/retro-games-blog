"use client"

import { Suspense, useEffect, useState } from "react"
import { useSearchParams } from "next/navigation"
import Link from "next/link"
import { Post } from "@/entities/post"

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
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">
        Search Results for &quot;{query}&quot;
      </h1>
      
      {loading ? (
        <div>Searching...</div>
      ) : results.length === 0 ? (
        <div className="text-gray-500">No posts found</div>
      ) : (
        <div className="space-y-4">
          {results.map((post) => (
            <article key={post.id} className="border rounded p-4">
              <Link href={`/posts/${post.id}`}>
                <h2 className="text-xl font-semibold hover:text-blue-600">{post.title}</h2>
              </Link>
              <p className="text-gray-600 mt-2 line-clamp-2">{post.content}</p>
            </article>
          ))}
        </div>
      )}
    </div>
  )
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="container mx-auto px-4 py-8">Loading...</div>}>
      <SearchContent />
    </Suspense>
  )
}
