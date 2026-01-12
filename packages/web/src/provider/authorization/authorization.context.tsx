import { createContext } from "react"
import { UserType } from "../../types/user.type"

export type AuthorizationContextType = {
  logout: () => void
  user: UserType | null
  login: (userData: UserType) => void
}

export const AuthorizationContext = createContext<AuthorizationContextType>({
  user: null,
  login: () => {},
  logout: () => {},
})
