import { NextRequest, NextResponse } from "next/server"
import { db } from "@/db"
import { posts } from "@/db/schema"
import { getSession } from "@/lib/auth"
import { eq, desc, SQL } from "drizzle-orm"

export async function GET(req: NextRequest) {
  try {
    const searchParams = req.nextUrl.searchParams
    const published = searchParams.get("published")
    const page = parseInt(searchParams.get("page") || "1")
    const limit = parseInt(searchParams.get("limit") || "10")

    let whereClause: SQL | undefined
    if (published === "true") {
      whereClause = eq(posts.published, true)
    }

    const allPosts = await db.select()
      .from(posts)
      .where(whereClause)
      .orderBy(desc(posts.createdAt))

    const total = allPosts.length
    const startIndex = (page - 1) * limit
    const paginatedPosts = allPosts.slice(startIndex, startIndex + limit)

    return NextResponse.json({
      posts: paginatedPosts,
      pagination: { page, limit, total, pages: Math.ceil(total / limit) || 1 },
    })
  } catch (error) {
    console.error("Get posts error:", error)
    return NextResponse.json({ error: "Failed to fetch posts" }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await getSession()
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const body = await req.json()
    const { title, content, published } = body

    if (!title || !content) {
      return NextResponse.json({ error: "Title and content are required" }, { status: 400 })
    }

    const newPost = await db.insert(posts).values({
      title,
      content,
      published: published || false,
      userId: session.userId as number,
    }).returning()

    return NextResponse.json({ post: newPost[0] }, { status: 201 })
  } catch (error) {
    console.error("Create post error:", error)
    return NextResponse.json({ error: "Failed to create post" }, { status: 500 })
  }
}
