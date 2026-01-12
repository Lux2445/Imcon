import Calendar from "react-calendar"
import "react-calendar/dist/Calendar.css"
import styles from "./subscription-list.module.css"
import { useEffect, useRef, useState } from "react"
import filter from "../../assets/images/filter.png"
import { ShowAllState, Value } from "../types/subscription.types"
import { SubscriptionTable } from "./subscription-table/subscription-table.component"
import { Icon } from "../../ui-components/icon/icon.component"
import { useWindowDimensions } from "../../hooks/window-dimensions.hook"

export function Subscription() {
  // ---------------------------------------------------------------------------
  // variables
  // ---------------------------------------------------------------------------
  const { width: screenWidth, height: screenHeight } = useWindowDimensions()
  const dropdownRef = useRef<HTMLDivElement>(null)
  const [filters, setFilters] = useState({
    activeOperator: [] as any[],
    paymentMethod: [] as any[],
    selectedDate: new Date() as Value,
  })
  const [tempFilters, setTempFilters] = useState({
    activeOperator: [] as any[],
    paymentMethod: [] as any[],
    selectedDate: new Date() as Value,
  })
  const [showAll, setShowAll] = useState<ShowAllState>({
    Дата: false,
    Оператор: false,
    СтатусОплаты: false,
  })

  // ---------------------------------------------------------------------------
  // effects
  // ---------------------------------------------------------------------------
  useEffect(() => {
    let handler = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setShowAll({
          Дата: false,
          Оператор: false,
          СтатусОплаты: false,
        })
      }
    }
    document.addEventListener("mousedown", handler)
  }, [])

  // ---------------------------------------------------------------------------
  // functions
  // ---------------------------------------------------------------------------
  function Operators(operator: string) {
    setTempFilters((prev) => ({
      ...prev,
      activeOperator: prev.activeOperator.includes(operator)
        ? prev.activeOperator.filter((item) => item !== operator)
        : [...prev.activeOperator, operator],
    }))
  }

  function handleConfirm() {
    setFilters(tempFilters)

    setShowAll({
      Дата: false,
      Оператор: false,
      СтатусОплаты: false,
    })
  }

  function PaymentMethod(payment: string) {
    setTempFilters((prev) => ({
      ...prev,
      paymentMethod: prev.paymentMethod.includes(payment)
        ? prev.paymentMethod.filter((item) => item !== payment)
        : [...prev.paymentMethod, payment],
    }))
  }

  function ResetFilter() {
    setTempFilters({
      activeOperator: [],
      paymentMethod: [],
      selectedDate: new Date(),
    })

    setFilters({
      activeOperator: [],
      paymentMethod: [],
      selectedDate: new Date(),
    })
  }

  function toggleShowAll(key: keyof ShowAllState) {
    setShowAll((prev) => {
      return {
        ...prev,
        [key]: !prev[key],
      }
    })
  }

  // ---------------------------------------------------------------------------
  return (
    <section
      style={{ width: screenWidth, height: screenHeight, overflowY: "scroll" }}
    >
      <div className={styles.section}>
        {/* --------------------------------------------------------------------------- */}
        {/* MESSAGE HEADER */}
        {/* --------------------------------------------------------------------------- */}
        <h1>Список подписок</h1>
        <article className={styles.dropdownMenu}>
          <div className={styles.dropdownPhoto}>
            <img src={filter} alt="Filter Image" />
          </div>

          {/* --------------------------------------------------------------------------- */}
          {/* DATE */}
          {/* --------------------------------------------------------------------------- */}
          <div className={styles.data}>
            <div className={styles.dropdownItem}>
              <div
                className={styles.dropdownHeader}
                onClick={() => toggleShowAll("Дата")}
              >
                Дата
                <Icon
                  name={
                    showAll.Дата
                      ? "fa-solid fa-chevron-up"
                      : "fa-solid fa-chevron-down"
                  }
                  size="small"
                  color="#000000"
                />
              </div>
              {showAll.Дата && (
                <div className={styles.dropdownContent} ref={dropdownRef}>
                  <Calendar
                    onChange={(date) =>
                      setTempFilters((prev) => ({
                        ...prev,
                        selectedDate: date,
                      }))
                    }
                    value={tempFilters.selectedDate}
                  />
                  <div className={styles.acceptButton}>
                    <button onClick={handleConfirm}>Принять</button>
                  </div>
                </div>
              )}
            </div>

            {/* --------------------------------------------------------------------------- */}
            {/* OPERATOR */}
            {/* --------------------------------------------------------------------------- */}
            <div className={styles.dropdownItem}>
              <div
                className={styles.dropdownHeader}
                onClick={() => toggleShowAll("Оператор")}
              >
                Оператор
                <Icon
                  name={
                    showAll.Оператор
                      ? "fa-solid fa-chevron-up"
                      : "fa-solid fa-chevron-down"
                  }
                  size="small"
                  color="#000000"
                />
              </div>
              {showAll.Оператор && (
                <div className={styles.dropdownContent} ref={dropdownRef}>
                  <p>Выберите сотовых операторов</p>
                  <div className={styles.operatorsContainer}>
                    <span
                      className={`${styles.operatorsCompany} ${tempFilters.activeOperator.includes("Мегафон") ? styles.active : ""}`}
                      onClick={() => Operators("Мегафон")}
                    >
                      Мегафон
                    </span>
                    <span
                      className={`${styles.operatorsCompany} ${tempFilters.activeOperator.includes("Babilon M") ? styles.active : ""}`}
                      onClick={() => Operators("Babilon M")}
                    >
                      Babilon M
                    </span>
                    <span
                      className={`${styles.operatorsCompany} ${tempFilters.activeOperator.includes("O mobile") ? styles.active : ""}`}
                      onClick={() => Operators("O mobile")}
                    >
                      O mobile
                    </span>
                    <span
                      className={`${styles.operatorsCompany} ${tempFilters.activeOperator.includes("Tcell") ? styles.active : ""}`}
                      onClick={() => Operators("Tcell")}
                    >
                      Tcell
                    </span>
                    <span
                      className={`${styles.operatorsCompany} ${tempFilters.activeOperator.includes("Z mobile") ? styles.active : ""}`}
                      onClick={() => Operators("Z mobile")}
                    >
                      Z mobile
                    </span>
                  </div>
                  <div className={styles.acceptButton}>
                    <button onClick={handleConfirm}>Принять</button>
                  </div>
                </div>
              )}
            </div>

            {/* --------------------------------------------------------------------------- */}
            {/* PAYMENT METHOD */}
            {/* --------------------------------------------------------------------------- */}
            <div className={styles.dropdownItem}>
              <div
                className={styles.dropdownHeader}
                onClick={() => toggleShowAll("СтатусОплаты")}
              >
                Статус оплаты
                <Icon
                  name={
                    showAll.СтатусОплаты
                      ? "fa-solid fa-chevron-up"
                      : "fa-solid fa-chevron-down"
                  }
                  size="small"
                  color="#000000"
                />
              </div>
              {showAll.СтатусОплаты && (
                <div className={styles.dropdownContent} ref={dropdownRef}>
                  <p>Выберите сотовых операторов</p>
                  <div className={styles.operatorsContainer}>
                    <button
                      className={`${styles.firstButton} ${tempFilters.paymentMethod.includes("Оплачено") ? styles.paidStatus : ""}`}
                      onClick={() => PaymentMethod("Оплачено")}
                    >
                      Оплачено
                    </button>
                    <button
                      className={`${styles.secondButton} ${tempFilters.paymentMethod.includes("Оплата не прошла") ? styles.notReceivedStatus : ""}`}
                      onClick={() => PaymentMethod("Оплата не прошла")}
                    >
                      Оплата не прошла
                    </button>
                    <button
                      className={`${styles.thirdButton} ${tempFilters.paymentMethod.includes("Отписался") ? styles.unsubscribedStatus : ""}`}
                      onClick={() => PaymentMethod("Отписался")}
                    >
                      Отписался
                    </button>
                  </div>
                  <div className={styles.acceptButton}>
                    <button onClick={handleConfirm}>Принять</button>
                  </div>
                </div>
              )}
            </div>

            {/* --------------------------------------------------------------------------- */}
            {/* RESET BUTTON */}
            {/* --------------------------------------------------------------------------- */}
            <div
              className={`${styles.dropdownHeader} ${styles.lastColumn}`}
              onClick={ResetFilter}
            >
              <Icon name="fa-solid fa-rotate-left" size="small" />
              Сбросить фильтр
            </div>
          </div>
        </article>
      </div>
      {/* --------------------------------------------------------------------------- */}
      {/* TABLE */}
      {/* --------------------------------------------------------------------------- */}
      <SubscriptionTable
        activeOperator={filters.activeOperator}
        paymentMethod={filters.paymentMethod}
      />
    </section>
  )
}
