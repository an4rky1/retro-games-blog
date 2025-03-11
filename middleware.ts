import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"
import { verifyToken } from "./lib/auth"

const publicPaths = ["/", "/login", "/register", "/posts", "/search"]
const apiPublicPaths = ["/api/auth/login", "/api/auth/register", "/api/posts", "/api/search"]

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl
  
  // Check if it's an API route
  if (pathname.startsWith("/api/")) {
    const isPublicApi = apiPublicPaths.some(path => pathname.startsWith(path))
    if (isPublicApi) {
      return NextResponse.next()
    }
    
    const token = request.cookies.get("token")?.value
    if (!token) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }
    
    const payload = await verifyToken(token)
    if (!payload) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }
    
    return NextResponse.next()
  }
  
  // Check if it's a public page
  if (publicPaths.some(path => pathname.startsWith(path))) {
    return NextResponse.next()
  }
  
  // Protected pages
  const token = request.cookies.get("token")?.value
  
  if (!token) {
    return NextResponse.redirect(new URL("/login", request.url))
  }
  
  const payload = await verifyToken(token)
  if (!payload) {
    return NextResponse.redirect(new URL("/login", request.url))
  }
  
  return NextResponse.next()
}

export const config = {
  matcher: ["/dashboard/:path*", "/profile/:path*", "/posts/new/:path*", "/api/:path*"],
}
