import Link from "next/link"
import { LoginForm } from "@/features/auth-by-email"

export default function LoginPage() {
  return (
    <div className="min-h-screen flex">
      <div className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <Link href="/" className="inline-block text-2xl font-bold text-primary mb-2">
              Blog Platform
            </Link>
            <h1 className="text-3xl font-bold mb-2">Welcome back</h1>
            <p className="text-muted-foreground">
              Sign in to your account to continue
            </p>
          </div>
          
          <div className="rounded-lg border bg-card p-6">
            <LoginForm />
          </div>
          
          <p className="text-center mt-6 text-muted-foreground">
            Don&apos;t have an account?{" "}
            <Link href="/register" className="text-primary hover:underline font-medium">
              Sign up
            </Link>
          </p>
        </div>
      </div>
      
      <div className="hidden lg:flex flex-1 bg-gradient-to-br from-blue-600 to-indigo-700 items-center justify-center p-12">
        <div className="max-w-md text-white">
          <h2 className="text-4xl font-bold mb-4">Join Our Community</h2>
          <p className="text-blue-100 text-lg">
            Discover amazing stories, share your thoughts, and connect with writers from around the world.
          </p>
        </div>
      </div>
    </div>
  )
}
