import { NextRequest, NextResponse } from "next/server"
import { db } from "@/db"
import { posts } from "@/db/schema"
import { getSession } from "@/lib/auth"
import { eq, and } from "drizzle-orm"

export async function GET(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const post = await db.select().from(posts).where(eq(posts.id, parseInt(params.id))).limit(1)
    
    if (!post.length) {
      return NextResponse.json({ error: "Post not found" }, { status: 404 })
    }
    
    return NextResponse.json({ post: post[0] })
  } catch (error) {
    console.error("Get post error:", error)
    return NextResponse.json({ error: "Failed to fetch post" }, { status: 500 })
  }
}

export async function PUT(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getSession()
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }
    
    const body = await req.json()
    const post = await db.select().from(posts).where(eq(posts.id, parseInt(params.id))).limit(1)
    
    if (!post.length) {
      return NextResponse.json({ error: "Post not found" }, { status: 404 })
    }
    
    if (post[0].userId !== session.userId) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 })
    }
    
    const updated = await db.update(posts)
      .set({ ...body, updatedAt: new Date() })
      .where(eq(posts.id, parseInt(params.id)))
      .returning()
    
    return NextResponse.json({ post: updated[0] })
  } catch (error) {
    console.error("Update post error:", error)
    return NextResponse.json({ error: "Failed to update post" }, { status: 500 })
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getSession()
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }
    
    const post = await db.select().from(posts).where(eq(posts.id, parseInt(params.id))).limit(1)
    
    if (!post.length) {
      return NextResponse.json({ error: "Post not found" }, { status: 404 })
    }
    
    if (post[0].userId !== session.userId) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 })
    }
    
    await db.delete(posts).where(eq(posts.id, parseInt(params.id)))
    
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Delete post error:", error)
    return NextResponse.json({ error: "Failed to delete post" }, { status: 500 })
  }
}
