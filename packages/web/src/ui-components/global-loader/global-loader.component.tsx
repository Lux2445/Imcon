import styles from "./global-loader.module.css"

export function GlobalLoader() {
  return (
    <div className={styles.mask}>
      <div className={styles.maskWtapepr}>
        <h1 className={styles.maskTitle}>
          <span className={styles.maskSpan}>D</span>
          <span className={styles.maskSpan}>o</span>
          <span className={styles.maskSpan}>c</span>
          <span className={styles.maskSpan}>M</span>
          <span className={styles.maskSpan}>e</span>
          <span className={styles.maskSpan}>d</span>
        </h1>
      </div>
    </div>
  )
}
