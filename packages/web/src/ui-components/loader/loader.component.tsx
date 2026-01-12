import styles from "./loader.module.css"

export function Loader() {
  return (
    <div className={styles.loaderContainer}>
      <div className={styles.square}></div>
      <div className={styles.square}></div>
      <div className={styles.square}></div>
      <div className={styles.square}></div>
    </div>
  )
}
