"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Header } from "@/widgets/header"
import { Input } from "@/shared/ui/input"
import { Label } from "@/shared/ui/label"
import { Textarea } from "@/shared/ui/textarea"
import { Button } from "@/shared/ui/button"
import { Alert, AlertDescription } from "@/shared/ui/alert"

export default function NewPostPage() {
  const [title, setTitle] = useState("")
  const [content, setContent] = useState("")
  const [published, setPublished] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const router = useRouter()
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError("")
    
    try {
      const res = await fetch("/api/posts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, content, published }),
      })
      
      if (!res.ok) {
        const data = await res.json()
        throw new Error(data.error || "Failed to create post")
      }
      
      router.push("/dashboard")
    } catch (err: any) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }
  
  return (
    <div className="min-h-screen flex flex-col bg-[rgb(var(--background))]">
      <Header />
      
      <main className="flex-1 py-8">
        <div className="container-retro">
          <div className="mb-8">
            <Link href="/dashboard" className="text-sm text-[rgb(var(--accent))] font-bold hover:underline mb-2 inline-block">
              ← Back to Dashboard
            </Link>
            <h1 className="text-2xl font-bold text-[rgb(var(--accent))] text-glow">✍️ Create New Post</h1>
            <p className="text-sm text-[rgb(var(--muted-foreground))] font-vt323">Share your thoughts with the world</p>
          </div>
          
          {error && (
            <Alert className="mb-6 border-destructive text-destructive">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="title">Title</Label>
              <Input
                id="title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Enter an engaging title..."
                required
                className="text-lg"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="content">Content</Label>
              <Textarea
                id="content"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Write your story here..."
                required
                className="min-h-[400px] font-mono"
              />
            </div>
            
            <div className="flex items-center gap-4 pixel-card p-6">
              <input
                id="published"
                type="checkbox"
                checked={published}
                onChange={(e) => setPublished(e.target.checked)}
                className="h-4 w-4 border-input"
              />
              <div>
                <Label htmlFor="published" className="font-medium">Publish immediately</Label>
                <p className="text-sm text-[rgb(var(--muted-foreground))] font-vt323">
                  {published ? "Post will be visible to everyone" : "Post will be saved as draft"}
                </p>
              </div>
            </div>
            
            <div className="flex gap-4 pt-4 border-t-4 border-[rgb(var(--border))]">
              <Button type="submit" disabled={loading} size="lg">
                {loading ? "Publishing..." : published ? "Publish Post" : "Save Draft"}
              </Button>
              <Button type="button" variant="secondary" size="lg" onClick={() => router.back()}>
                Cancel
              </Button>
            </div>
          </form>
        </div>
      </main>
    </div>
  )
}
