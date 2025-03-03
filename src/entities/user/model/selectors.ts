import { User } from "./types"

export const selectUserPublicData = (user: User): Omit<User, "password"> => {
  const { password, ...publicData } = user as User & { password?: string }
  return publicData as Omit<User, "password">
}
