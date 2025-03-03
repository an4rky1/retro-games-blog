import { NextRequest, NextResponse } from "next/server"
import { db } from "@/db"
import { users } from "@/db/schema"
import bcrypt from "bcryptjs"
import { createToken } from "@/lib/auth"

export async function POST(req: NextRequest) {
  const body = await req.json()
  const { email, password } = body
  
  const user = await db.select().from(users).where({ email }).limit(1)
  
  if (!user.length) {
    return NextResponse.json({ error: "Invalid credentials" }, { status: 401 })
  }
  
  const valid = await bcrypt.compare(password, user[0].password)
  if (!valid) {
    return NextResponse.json({ error: "Invalid credentials" }, { status: 401 })
  }
  
  const token = await createToken({ userId: user[0].id, email: user[0].email })
  
  const response = NextResponse.json({ user: user[0] })
  response.cookies.set("token", token, { httpOnly: true })
  
  return response
}
