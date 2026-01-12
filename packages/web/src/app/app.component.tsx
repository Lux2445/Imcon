import styles from "../styles/global.module.css"
import { MainRoutes } from "./routes/main.routes"
import { AlertProvider } from "../provider/alert/alert.provider"
import { ModalProvider } from "../ui-components/modal/modal.provider"
import { AuthorizationProvider } from "../provider/authorization/authorization.provider"

export function App() {
  // ---------------------------------------------------------------------------
  return (
    <div className={styles.root}>
      <AuthorizationProvider>
        <ModalProvider>
          <AlertProvider>
            <MainRoutes />
          </AlertProvider>
        </ModalProvider> 
      </AuthorizationProvider>
    </div>
  )
}
