import styles from "./services.module.css"
import { useState, useEffect } from "react"
import { Services } from "./services.component"
import Tarif from "../../assets/img/png/tarif1.png"
import { AddService } from "./add-services.component"
import { useLocation, useNavigate } from "react-router-dom"
import { useWindowDimensions } from "../../hooks/window-dimensions.hook"
import { Button } from "../../ui-components/button/button.component"

type ServiceType = {
  id: number
  title: string
  description: string
  price: number
  duration: string
  consultations: number
  doctor: string
  image: string
}

const defaultServices: ServiceType[] = [
  {
    id: 1,
    title: "Личный терапевт",
    description:
      "Онлайн-консультация личного терапевта – доступная медицинская помощь 24/7. Онлайн-консультация дежурного терапевта – это удобный способ получить профессиональную медицинскую поддержку в любое время суток. Что входит в услугу: Консультация врача – квалифицированный терапевт ответит на ваши вопросы, проведет оценку состояния и даст рекомендации. Стоимость – всего 1 сомони. Срок действия – 24 часа с момента оплаты. Количество консультаций – 1. Как это работает: Регистрация – оформите заявку и получите доступ к консультации. Связь с врачом – дежурный терапевт проведет разбор симптомов, оценит ваше состояние и даст рекомендации. Рекомендации и советы – вы получите квалифицированные рекомендации по вашему состоянию.",
    price: 1,
    duration: "24 часа",
    consultations: 1,
    doctor: "Фаррух Рахимов",
    image: Tarif,
  },
  {
    id: 2,
    title: "Дежурный врач",
    description:
      "Онлайн-консультация дежурного терапевта – доступная медицинская помощь 24/7. Онлайн-консультация дежурного терапевта – это удобный способ получить профессиональную медицинскую поддержку в любое время суток. Что входит в услугу: Консультация врача – квалифицированный терапевт ответит на ваши вопросы, проведет оценку состояния и даст рекомендации. Стоимость – всего 1 сомони. Срок действия – 24 часа с момента оплаты. Количество консультаций – 1. Как это работает: Регистрация – оформите заявку и получите доступ к консультации. Связь с врачом – дежурный терапевт проведет разбор симптомов, оценит ваше состояние и даст рекомендации. Рекомендации и советы – вы получите квалифицированные рекомендации по вашему состоянию.",
    price: 1,
    duration: "24 часа",
    consultations: 1,
    doctor: "Фаррух Рахимов",
    image: Tarif,
  },
]

export function MainServices() {
  // ---------------------------------------------------------------------------
  // variables
  // ---------------------------------------------------------------------------

  const location = useLocation()
  const navigate = useNavigate()
  const { height: screenHeight } = useWindowDimensions()
  const [services, setServices] = useState<ServiceType[]>([])

  // ---------------------------------------------------------------------------
  // effects
  // ---------------------------------------------------------------------------

  useEffect(() => {
    const stored = localStorage.getItem("services")

    if (stored && stored.length > 2) {
      const parsedServices = JSON.parse(stored)
      setServices(parsedServices)
    } else {
      localStorage.setItem("services", JSON.stringify(defaultServices))
      setServices(defaultServices)
    }
  }, [])

  // ---------------------------------------------------------------------------
  return (
    <div
      className={styles.mainContainerTitle}
      style={{ height: screenHeight - 170 }}
    >
      <h1 className={styles.mainContainerText}>Услуги</h1>
      <div className={styles.mainContainer}>
        <div className={styles.sidebar}>
          <Button
            className={styles.addButton}
            onClick={() => navigate("/services/add")}
          >
            Добавить услугу
          </Button>
          <h1>Список услуг</h1>
          <div className={styles.servicesList}>
            {services.map((service) => (
              <div
                key={service.id}
                className={styles.serviceCard}
                onClick={() => navigate(`/services/${service.id}`)}
              >
                <img
                  src={service.image}
                  alt={service.title}
                  className={styles.serviceImage}
                />
                <h2 className={styles.serviceTitle}>{service.title}</h2>
                <div className={styles.serviceDescription}>
                  <div className={styles.serviceDetails}>
                    <p>Кол-во консультаций: {service.consultations}</p>
                    <p>Срок действия: {service.duration}</p>
                  </div>
                  <div className={styles.priceContainer}>
                    <span className={styles.price}>{service.price} c.</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        {location.pathname === "/services/add" ? <AddService /> : <Services />}
      </div>
    </div>
  )
}
