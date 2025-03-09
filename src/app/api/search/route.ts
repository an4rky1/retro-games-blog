import { NextRequest, NextResponse } from "next/server"
import { db } from "@/db"
import { posts, tags, postsTags } from "@/db/schema"
import { sql } from "drizzle-orm"

export async function GET(req: NextRequest) {
  try {
    const searchParams = req.nextUrl.searchParams
    const query = searchParams.get("q")
    const tag = searchParams.get("tag")
    
    if (!query && !tag) {
      return NextResponse.json({ posts: [], tags: [] })
    }
    
    let results: any[] = []
    
    if (query) {
      results = await db.select()
        .from(posts)
        .where(sql`${posts.title} ILIKE ${`%${query}%`} OR ${posts.content} ILIKE ${`%${query}%`}`)
        .limit(10)
    }
    
    if (tag) {
      const tagPosts = await db.select({
        id: posts.id,
        title: posts.title,
        content: posts.content,
        published: posts.published,
        userId: posts.userId,
        createdAt: posts.createdAt,
        updatedAt: posts.updatedAt,
      })
        .from(postsTags)
        .innerJoin(tags, sql`${postsTags.tagId} = ${tags.id}`)
        .innerJoin(posts, sql`${postsTags.postId} = ${posts.id}`)
        .where(sql`${tags.name} = ${tag}`)
        .limit(10)
      
      results = tagPosts
    }
    
    // Get matching tags
    let matchingTags: any[] = []
    if (query) {
      matchingTags = await db.select()
        .from(tags)
        .where(sql`${tags.name} ILIKE ${`%${query}%`}`)
        .limit(5)
    }
    
    return NextResponse.json({ posts: results, tags: matchingTags })
  } catch (error) {
    console.error("Search error:", error)
    return NextResponse.json({ error: "Search failed" }, { status: 500 })
  }
}
