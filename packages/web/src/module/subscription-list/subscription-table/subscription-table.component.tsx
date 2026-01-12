import styles from "./subscription-table.module.css"
import { SubscriptionTableProps } from "../../types/subscription.types"
import { Icon } from "../../../ui-components/icon/icon.component"

// ---------------------------------------------------------------------------
// Subscriptions temporary data
// ---------------------------------------------------------------------------

const subscriptions = [
  {
    phone: "+992003003001",
    name: "Christine Brooks",
    operator: "Мегафон",
    date: "04.09.2025",
    subscriptionStatus: "Подписан",
    paymentStatus: "Оплачено",
  },
  {
    phone: "+992003003001",
    name: "Christine Brooks",
    operator: "Мегафон",
    date: "04.09.2025",
    subscriptionStatus: "Подписан",
    paymentStatus: "Оплачено",
  },
  {
    phone: "+992003003002",
    name: "John Smith",
    operator: "Babilon M",
    date: "05.09.2025",
    subscriptionStatus: "Подписан",
    paymentStatus: "Оплачено",
  },
]

export function SubscriptionTable({
  activeOperator,
  paymentMethod,
}: SubscriptionTableProps) {
  // ---------------------------------------------------------------------------
  // variables
  // ---------------------------------------------------------------------------
  const filteredSubscriptions = subscriptions
    .filter((item) =>
      activeOperator.length > 0 ? activeOperator.includes(item.operator) : true,
    )
    .filter((item) =>
      paymentMethod.length > 0
        ? paymentMethod.includes(item.paymentStatus)
        : true,
    )

  // ---------------------------------------------------------------------------
  return (
    <>
      <div className={styles.content}>
        <table>
          <thead>
            <tr>
              <th>Номер телефона</th>
              <th>ФМО</th>
              <th>Сотовый оператор</th>
              <th>Дата подписки</th>
              <th>Статус подписки</th>
              <th>Статус оплаты</th>
            </tr>
          </thead>
          <tbody>
            {filteredSubscriptions.map((sub, index) => (
              <tr key={index}>
                <td>{sub.phone}</td>
                <td>{sub.name}</td>
                <td>{sub.operator}</td>
                <td>{sub.date}</td>
                <td>{sub.subscriptionStatus}</td>
                <td className={styles.paymentStatus}>
                  <p>{sub.paymentStatus}</p>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <article className={styles.lastContent}>
        <div className={styles.container}>
          <p>
            Showing {filteredSubscriptions.length > 0 ? 1 : 0}-
            {filteredSubscriptions.length} of {subscriptions.length}
          </p>
          <div className={styles.buttons}>
            <button className={`${styles.nextIcon} ${styles.prev}`}>
              <Icon name="fa-solid fa-chevron-left" size="small" />
            </button>
            <button className={`${styles.nextIcon} ${styles.next}`}>
              <Icon name="fa-solid fa-chevron-right" size="small" />
            </button>
          </div>
        </div>
      </article>
    </>
  )
}
