import { useNavigate } from "react-router-dom"
import { ApiUtils } from "../../utils/api.utils"
import { UserType } from "../../types/user.type"
import { TokenUtils } from "../../utils/token.utils"
import { useAccountUser } from "../../hooks/user.hook"
import { AuthorizationContext } from "./authorization.context"
import { ReactNode, useState, useEffect, useCallback } from "react"
import { GlobalLoader } from "../../ui-components/global-loader/global-loader.component"

export const AuthorizationProvider: React.FC<{
  children: ReactNode
}> = ({ children }) => {
  // ---------------------------------------------------------------------------
  // variables
  // ---------------------------------------------------------------------------
  const navigate = useNavigate()
  const accountUser = useAccountUser()
  const [loader, setLoader] = useState<boolean>(true)
  const [user, setUser] = useState<UserType | null>(null)

  // ---------------------------------------------------------------------------
  // effect
  // ---------------------------------------------------------------------------

  useEffect(() => {
    checkAuth()
  }, [])

  // ---------------------------------------------------------------------------
  // function
  // ---------------------------------------------------------------------------

  const checkAuth = useCallback(async () => {
    setLoader(true)
    if (accountUser) setUser(accountUser)
    if (!accountUser) {
      setLoader(false)
      return
    }

    const tokens = TokenUtils.get()
    if (!tokens) {
      logout()
      return
    }

    try {
      const response = await ApiUtils.get("/api/admin/check")
      if (response.status !== 200) {
        logout()
      }
    } catch (error) {
      console.error("Authorization check failed", error)
      logout()
    } finally {
      setLoader(false)
    }
  }, [accountUser])

  function login(userData: UserType) {
    setUser(userData)
    localStorage.setItem("currentUser", JSON.stringify(userData))
  }

  const logout = useCallback(() => {
    console.log("====================================")
    console.log("11111111111111111111111111")
    console.log("====================================")
    setUser(null)
    localStorage.removeItem("currentUser")
    navigate("/")
  }, [navigate])

  // ---------------------------------------------------------------------------
  return (
    <AuthorizationContext.Provider value={{ user, login, logout }}>
      {loader ? <GlobalLoader /> : children}
    </AuthorizationContext.Provider>
  )
}
