import styles from "./page-not-found.module.css"
import { useNavigate } from "react-router-dom"
import error from "../../assets/images/error.png"

export function PageNotFound() {
  // ---------------------------------------------------------------------------
  // variables
  // ---------------------------------------------------------------------------

  const navigate = useNavigate()

  // ---------------------------------------------------------------------------
  return (
    <>
        <div className={styles.subContainer} onClick={() => navigate("/")}>
          <img src={error} alt="Error 404" width={250} height={250} />
          <button>Go to home page</button>
      </div>
    </>
  )
}
