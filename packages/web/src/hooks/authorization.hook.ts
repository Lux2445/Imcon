import { useContext } from "react"
import {
  AuthorizationContext,
  AuthorizationContextType,
} from "../provider/authorization/authorization.context"

export const useAuthorization = (): AuthorizationContextType => {
  const context = useContext(AuthorizationContext)
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
