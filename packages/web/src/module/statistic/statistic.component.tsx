import styles from "./statistic.module.css"
import CardOne from "../../assets/img/png/card-one.png"
import CardFour from "../../assets/img/png/four-card.png"
import CardThird from "../../assets/img/png/third-card.png"
import CardSecond from "../../assets/img/png/second-card.png"

export function Statistic() {
  return (
    <div className={styles.container}>
      <div className={styles.statistic}>
        <div className={styles.statisticWrapper}>
          <div className={styles.statisticWrapperTitle}>
            <h1>Статистика</h1>
          </div>
          <div className={styles.statisticWrapperCards}>
            <div className={styles.card}>
              <div className={styles.cardContent}>
                <p className={styles.cardTitle}>
                  Общее количество <br />
                  пользователей
                </p>

                <h2 className={styles.cardNumber}>40,689</h2>
              </div>
              <div className={styles.cardIcon}>
                <img src={CardOne} alt="" className={styles.logoFirst} />
              </div>
            </div>
            <div className={styles.card}>
              <div className={styles.cardContent}>
                <p className={styles.cardTitle}>
                  Общее количество <br />
                  подписок
                </p>
                <h2 className={styles.cardNumber}>10293</h2>
              </div>
              <div className={styles.cardIconSecond}>
                <img src={CardSecond} alt="" className={styles.logoFirst} />
              </div>
            </div>
            <div className={styles.card}>
              <div className={styles.cardContent}>
                <p className={styles.cardTitle}>
                  Общее количество <br />
                  покупок
                </p>
                <h2 className={styles.cardNumber}>89,000 TJS</h2>
              </div>
              <div className={styles.cardIconThird}>
                <img src={CardThird} alt="" className={styles.logoFirst} />
              </div>
            </div>
            <div className={styles.card}>
              <div className={styles.cardContent}>
                <p className={styles.cardTitle}>
                  Общее количество <br />
                  отписок
                </p>
                <h2 className={styles.cardNumber}>2040</h2>
              </div>
              <div className={styles.cardIconFour}>
                <img src={CardFour} alt="" className={styles.logoFirst} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
