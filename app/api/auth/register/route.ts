import { NextRequest, NextResponse } from "next/server"
import { db } from "@/db"
import { users } from "@/db/schema"
import bcrypt from "bcryptjs"

export async function POST(req: NextRequest) {
  const body = await req.json()
  const { email, password, name } = body
  
  // TODO: add validation
  const hashedPassword = await bcrypt.hash(password, 10)
  
  const user = await db.insert(users).values({
    email,
    password: hashedPassword,
    name,
  }).returning()
  
  return NextResponse.json({ user: user[0] })
}
