import classNames from "classnames"
import styles from "./alert.module.css"
import { AlertContext } from "./alert.context"
import { ReactNode, useEffect, useRef, useState } from "react"

export function AlertProvider(props: { children: ReactNode }) {
  // ---------------------------------------------------------------------------
  // variables
  // ---------------------------------------------------------------------------

  const [alerts, setAlerts] = useState<
    {
      id: string
      text: string
      type: "success" | "simple" | "danger"
    }[]
  >([])
  const [mode, setMode] = useState<"success" | "simple" | "danger">("simple")
  const timerRef = useRef<NodeJS.Timeout | null>(null)

  // ---------------------------------------------------------------------------
  // functions
  // ---------------------------------------------------------------------------

  useEffect(() => {
    timerRef.current = setInterval(() => {
      if (alerts.length > 0) removeAlert(alerts[alerts.length - 1])
    }, 2000)

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current)
        timerRef.current = null
      }
    }
  }, [alerts])

  // ---------------------------------------------------------------------------
  // functions
  // ---------------------------------------------------------------------------

  function removeAlert(alert: {
    id: string
    text: string
    type: "success" | "simple" | "danger"
  }) {
    const currentAlertElement = document.getElementById(`alert-${alert.id}`)
    const currentAlertTextElement = document.getElementById(
      `alertText-${alert.id}`,
    )

    if (currentAlertElement && currentAlertTextElement) {
      currentAlertElement.classList.add(styles.fadeAnimation)

      currentAlertTextElement.classList.add(styles.fadeTextAnimation)

      setTimeout(() => {
        setAlerts((prev) => prev.filter((elem) => elem.id != alert.id))
      }, 500)
    }
  }

  // ---------------------------------------------------------------------------
  return (
    <AlertContext.Provider
      value={{
        push({ text, type }) {
          setAlerts(
            [{ text, type, id: `${Date.now()}` }, ...alerts].slice(0, 4),
          )
          setMode(type)
        },
      }}
    >
      <div
        style={{
          position: "relative",
          // display: "flex",
          flexGrow: 1,
          overflowY: "auto",
        }}
      >
        {/* --------------------------------------------------------------------------- */}
        {/* ALERT LIST  */}
        {/* --------------------------------------------------------------------------- */}

        <div className={styles.alertsWrapper}>
          {alerts.map((alert) => (
            <div
              id={`alert-${alert.id}`}
              key={alert.id}
              className={classNames({
                [styles.alertWrapper]: true,
                [styles.alertSuccess]: mode === "success",
                [styles.alertSimple]: mode === "simple",
                [styles.alertDanger]: mode === "danger",
              })}
              onClick={() => {
                removeAlert(alert)
              }}
            >
              {/* --------------------------------------------------------------------------- */}
              {/* ALERT TEXT */}
              {/* --------------------------------------------------------------------------- */}

              <span id={`alertText-${alert.id}`} className={styles.alertText}>
                {alert.text}
              </span>

              {/* --------------------------------------------------------------------------- */}
              {/* XMARK */}
              {/* --------------------------------------------------------------------------- */}

              <div
                className={styles.xWrapper}
                onClick={() => {
                  removeAlert(alert)
                }}
              >
                <i className={classNames("fa-solid fa-xmark", styles.xIcon)} />
              </div>
            </div>
          ))}
        </div>

        {props.children}
      </div>
    </AlertContext.Provider>
  )
}
