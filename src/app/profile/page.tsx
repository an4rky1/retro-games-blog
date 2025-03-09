"use client"

import { useEffect, useState } from "react"
import { User } from "@/entities/user"

export default function ProfilePage() {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const [editing, setEditing] = useState(false)
  const [name, setName] = useState("")
  
  useEffect(() => {
    fetchProfile()
  }, [])
  
  const fetchProfile = async () => {
    try {
      const res = await fetch("/api/profile")
      if (res.ok) {
        const data = await res.json()
        setUser(data.user)
        setName(data.user.name || "")
      }
    } catch (error) {
      console.error("Failed to fetch profile:", error)
    } finally {
      setLoading(false)
    }
  }
  
  const handleUpdate = async () => {
    try {
      const res = await fetch("/api/profile", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name }),
      })
      
      if (res.ok) {
        const data = await res.json()
        setUser(data.user)
        setEditing(false)
      }
    } catch (error) {
      console.error("Failed to update profile:", error)
    }
  }
  
  if (loading) return <div>Loading...</div>
  if (!user) return <div>Not authenticated</div>
  
  return (
    <div className="container mx-auto px-4 py-8 max-w-2xl">
      <h1 className="text-3xl font-bold mb-8">Profile</h1>
      
      <div className="border rounded-lg p-6">
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-600 mb-1">Email</label>
          <p className="text-lg">{user.email}</p>
        </div>
        
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-600 mb-1">Name</label>
          {editing ? (
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3 py-2 border rounded"
            />
          ) : (
            <p className="text-lg">{user.name || "Not set"}</p>
          )}
        </div>
        
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-600 mb-1">Role</label>
          <p className="text-lg capitalize">{user.role}</p>
        </div>
        
        <div className="flex gap-4">
          {editing ? (
            <>
              <button onClick={handleUpdate} className="px-4 py-2 bg-blue-600 text-white rounded">
                Save
              </button>
              <button onClick={() => setEditing(false)} className="px-4 py-2 border rounded">
                Cancel
              </button>
            </>
          ) : (
            <button onClick={() => setEditing(true)} className="px-4 py-2 border rounded">
              Edit Profile
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
