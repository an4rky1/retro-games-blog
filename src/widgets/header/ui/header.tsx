import Link from "next/link"

export function Header() {
  return (
    <header className="border-b">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="text-xl font-bold">Blog Platform</Link>
        <nav className="flex gap-4">
          <Link href="/posts" className="hover:text-blue-600">Posts</Link>
          <Link href="/login" className="hover:text-blue-600">Login</Link>
          <Link href="/register" className="hover:text-blue-600">Register</Link>
        </nav>
      </div>
    </header>
  )
}
