import { NextRequest, NextResponse } from "next/server"
import { db } from "@/db"
import { users } from "@/db/schema"
import bcrypt from "bcryptjs"
import { eq } from "drizzle-orm"

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { email, password, name } = body

    // Validate input
    const errors: string[] = []
    if (!email || !email.includes("@")) {
      errors.push("Invalid email")
    }
    if (!password || password.length < 6) {
      errors.push("Password must be at least 6 characters")
    }
    if (!name || name.length < 2) {
      errors.push("Name is required")
    }

    if (errors.length > 0) {
      return NextResponse.json({ errors }, { status: 400 })
    }

    // Check if user exists
    const existing = await db.select().from(users).where(eq(users.email, email)).limit(1)
    if (existing.length > 0) {
      return NextResponse.json({ error: "User already exists" }, { status: 409 })
    }

    // Hash password and create user
    const hashedPassword = await bcrypt.hash(password, 12)

    const user = await db.insert(users).values({
      email,
      password: hashedPassword,
      name,
    }).returning({ id: users.id, email: users.email, name: users.name })

    return NextResponse.json({ user: user[0] }, { status: 201 })
  } catch (error) {
    console.error("Register error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
