import { NextRequest, NextResponse } from "next/server"
import { db } from "@/db"
import { users } from "@/db/schema"
import { getSession } from "@/lib/auth"
import { eq } from "drizzle-orm"

export async function GET() {
  try {
    const session = await getSession()
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }
    
    const user = await db.select()
      .from(users)
      .where(eq(users.id, session.userId))
      .limit(1)
    
    if (!user.length) {
      return NextResponse.json({ error: "User not found" }, { status: 404 })
    }
    
    const { password, ...userData } = user[0]
    return NextResponse.json({ user: userData })
  } catch (error) {
    console.error("Get profile error:", error)
    return NextResponse.json({ error: "Failed to fetch profile" }, { status: 500 })
  }
}

export async function PUT(req: NextRequest) {
  try {
    const session = await getSession()
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }
    
    const body = await req.json()
    const { name } = body
    
    const updated = await db.update(users)
      .set({ name, updatedAt: new Date() })
      .where(eq(users.id, session.userId))
      .returning()
    
    const { password, ...userData } = updated[0]
    return NextResponse.json({ user: userData })
  } catch (error) {
    console.error("Update profile error:", error)
    return NextResponse.json({ error: "Failed to update profile" }, { status: 500 })
  }
}
