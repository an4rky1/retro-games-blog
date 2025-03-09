import Link from "next/link"
import { Header } from "@/widgets/header"
import { SearchBar } from "@/features/search"

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Header />
      
      <main className="container mx-auto px-4 py-12">
        <section className="text-center mb-16">
          <h1 className="text-5xl font-bold mb-4">Welcome to Blog Platform</h1>
          <p className="text-xl text-gray-600 mb-8">
            Discover and share amazing stories
          </p>
          <div className="max-w-md mx-auto">
            <SearchBar />
          </div>
        </section>
        
        <section className="grid md:grid-cols-3 gap-8">
          <Link href="/posts" className="p-6 border rounded-lg hover:shadow-lg transition">
            <h2 className="text-xl font-semibold mb-2">📖 Browse Posts</h2>
            <p className="text-gray-600">Explore our collection of articles</p>
          </Link>
          <Link href="/register" className="p-6 border rounded-lg hover:shadow-lg transition">
            <h2 className="text-xl font-semibold mb-2">✍️ Start Writing</h2>
            <p className="text-gray-600">Create your account and publish</p>
          </Link>
          <Link href="/about" className="p-6 border rounded-lg hover:shadow-lg transition">
            <h2 className="text-xl font-semibold mb-2">ℹ️ About Us</h2>
            <p className="text-gray-600">Learn more about our platform</p>
          </Link>
        </section>
      </main>
      
      <footer className="border-t mt-16 py-8">
        <div className="container mx-auto px-4 text-center text-gray-600">
          © 2026 Blog Platform. Built with Next.js & Drizzle.
        </div>
      </footer>
    </div>
  )
}
