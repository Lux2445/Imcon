import { UserType } from "../types/user.type.js"

export function useAccountUser(): UserType | null {
  const localUser = localStorage.getItem("currentUser")
  const user: UserType | null = localUser ? JSON.parse(localUser) : null
  return user as UserType | null
}
