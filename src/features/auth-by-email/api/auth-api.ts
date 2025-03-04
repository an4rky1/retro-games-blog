export const authApi = {
  async login(data: { email: string; password: string }) {
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    })
    if (!res.ok) throw await res.json()
    return res.json()
  },
  
  async register(data: { email: string; password: string; name: string }) {
    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    })
    if (!res.ok) throw await res.json()
    return res.json()
  },
  
  async logout() {
    await fetch("/api/auth/logout", { method: "POST" })
  },
}
