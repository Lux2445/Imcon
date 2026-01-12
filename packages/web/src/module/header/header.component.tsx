import styles from "./header.module.css"
import { Icon } from "../../ui-components/icon/icon.component"
import { Button } from "../../ui-components/button/button.component"
import { useAuthorization } from "../../hooks/authorization.hook"

export function Header() {
  // ---------------------------------------------------------------------------
  // variables
  // ---------------------------------------------------------------------------

  const { logout } = useAuthorization()

  // ---------------------------------------------------------------------------
  return (
    <div className={styles.container}>
      <div className={styles.logOutContainer}>
        <Button
          mode="primary"
          onClick={() => logout()}
          className={styles.logOutButton}
        >
          Выход
          <Icon name="fa-solid fa-arrow-right-from-bracket" size="2.1" />
        </Button>
      </div>
    </div>
  )
}
