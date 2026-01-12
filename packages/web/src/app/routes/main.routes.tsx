import { AppRoutes } from "./app.routes"
import { Route, Routes } from "react-router-dom"
import { AdminLogin } from "../../module/login/login.component"
import { useAuthorization } from "../../hooks/authorization.hook"
import { PageNotFound } from "../../module/page-not-found/page-not-found.component"

export function MainRoutes() {
  // ---------------------------------------------------------------------------
  // variables
  // ---------------------------------------------------------------------------

  const { user } = useAuthorization()

  // ---------------------------------------------------------------------------
  return (
    <>
      {!user ? (
        <AppRoutes />
      ) : (
        <Routes>
          <Route path="/" element={<AdminLogin />} />
          <Route path="*" element={<PageNotFound />} />
        </Routes>
      )}
    </>
  )
}
