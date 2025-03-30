import { NextResponse } from "next/server"
import { db } from "@/db"
import { posts } from "@/db/schema"
import { getSession } from "@/lib/auth"
import { eq, desc } from "drizzle-orm"

export async function GET() {
  try {
    const session = await getSession()
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const userPosts = await db.select()
      .from(posts)
      .where(eq(posts.userId, session.userId as number))
      .orderBy(desc(posts.createdAt))

    return NextResponse.json({ posts: userPosts })
  } catch (error) {
    console.error("Get my posts error:", error)
    return NextResponse.json({ error: "Failed to fetch posts" }, { status: 500 })
  }
}
