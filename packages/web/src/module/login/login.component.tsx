import { useState } from "react"
import styles from "./login.module.css"
import { useNavigate } from "react-router-dom"
import { ApiUtils } from "../../utils/api.utils"
import { UserType } from "../../types/user.type"
import { useAlert } from "../../hooks/alert.hook"
import { TokenUtils } from "../../utils/token.utils"
import { useAuthorization } from "../../hooks/authorization.hook"
import { Input } from "../../ui-components/input/input.component"
import { Button } from "../../ui-components/button/button.component"
import { useWindowDimensions } from "../../hooks/window-dimensions.hook"

export function AdminLogin() {
  // ---------------------------------------------------------------------------
  // variables
  // ---------------------------------------------------------------------------

  const alert = useAlert()
  const navigate = useNavigate()
  const { login } = useAuthorization()
  const [userLogin, setuUserLogin] = useState<{
    phone: string
    password: string
  }>({
    phone: "",
    password: "",
  })
  const { width: screenWidth, height: screenHeight } = useWindowDimensions()

  // ---------------------------------------------------------------------------
  // functions
  // ---------------------------------------------------------------------------

  async function submit() {
    try {
      const response = await ApiUtils.post("/api/admin/login", userLogin)

      if (response.status === 404) {
        const result: { message: string } = await response.json()
        alert.push({
          text: result.message,
          type: "danger",
        })
        return
      }

      const result: UserType & { tokens: string } = await response.json()
      if (result.id) {
        TokenUtils.set(result.tokens)
        login({ ...result })
        navigate("/")
      } else {
        alert.push({
          text: (result as any).message,
          type: "danger",
        })
      }
    } catch (error: any) {
      alert.push({
        text: String(error),
        type: "danger",
      })
    }
  }

  // ---------------------------------------------------------------------------
  return (
    <div
      className={styles.loginContainer}
      style={{ width: screenWidth, height: screenHeight }}
    >
      <div className={styles.loginBox}>
        <h2 className={styles.loginTitle}>Вход в админ-панель</h2>
        <form>
          <div className={styles.inputGroup}>
            <Input
              type="text"
              label="Номер телефона"
              placeholder="Введите номер телефона"
              value={userLogin.phone}
              wrapperClassName={styles.inputStyle}
              onValueChange={(e) => {
                setuUserLogin((prev) => ({ ...prev, phone: e }))
              }}
            />
          </div>
          <div className={styles.inputGroup && styles.passwordGroup}>
            <Input
              type="password"
              label="Пароль"
              placeholder="Введите пароль"
              value={userLogin.password}
              wrapperClassName={styles.inputStyle}
              onValueChange={(e) => {
                setuUserLogin((prev) => ({ ...prev, password: e }))
              }}
            />
          </div>
          <Button
            type="button"
            onClick={() => submit()}
            className={styles.loginButton}
            disabled={
              userLogin.phone.trim() === "" || userLogin.password.trim() === ""
            }
          >
            Войти
          </Button>
        </form>
      </div>
    </div>
  )
}
