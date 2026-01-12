import React, { useState, useEffect } from "react"
import { useParams, useNavigate } from "react-router-dom"
import styles from "./services.module.css"
import Tarif from "../../assets/img/png/tarif1.png"
import { Icon } from "../../ui-components/icon/icon.component"
import { Input } from "../../ui-components/input/input.component"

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
      "Онлайн-консультация личного терапевта – доступная медицинская помощь 24/7. Консультация врача – квалифицированный терапевт ответит на ваши вопросы, проведет оценку состояния и даст рекомендации. Стоимость – всего 1 сомони. Срок действия – 24 часа. Количество консультаций – 1.",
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
      "Онлайн-консультация дежурного терапевта – это удобный способ получить профессиональную медицинскую поддержку в любое время суток. Консультация врача, советы и рекомендации. Срок действия – 24 часа. Количество консультаций – 1.",
    price: 1,
    duration: "24 часа",
    consultations: 1,
    doctor: "Фаррух Рахимов",
    image: Tarif,
  },
]

export const Services: React.FC = () => {
  const [services, setServices] = useState<ServiceType[]>([])
  const [selectedService, setSelectedService] = useState<ServiceType | null>(
    null,
  )
  const [isEditing, setIsEditing] = useState(false)
  const [editedService, setEditedService] = useState<ServiceType | null>(null)
  const [isAnimating, setIsAnimating] = useState(false)
  const [showModal, setShowModal] = useState(false)
  const [pendingService, setPendingService] = useState<ServiceType | null>(null)

  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()

  useEffect(() => {
    const stored = localStorage.getItem("services")
    if (stored) {
      setServices(JSON.parse(stored))
    } else {
      localStorage.setItem("services", JSON.stringify(defaultServices))
      setServices(defaultServices)
    }
  }, [])

  useEffect(() => {
    if (!id) return
    const found = services.find((s) => s.id === Number(id))
    if (!found) return

    const hasChanges =
      editedService &&
      JSON.stringify(editedService) !== JSON.stringify(selectedService)

    if (hasChanges) {
      setPendingService(found)
      setShowModal(true)
    } else {
      setSelectedService(found)
      setEditedService(found)
      setIsEditing(false)
      setPendingService(null)
    }
  }, [id])

  const doctors = [
    "Фаррух Рахимов",
    "Алина Джураева",
    "Мухаммад Саидов",
    "Нигина Набиева",
  ]

  const handleDelete = () => {
    if (!selectedService) return
    const updatedServices = services.filter((s) => s.id !== selectedService.id)
    setServices(updatedServices)
    localStorage.setItem("services", JSON.stringify(updatedServices))
    setSelectedService(updatedServices.length > 0 ? updatedServices[0] : null)
    setEditedService(null)
    setIsEditing(false)
    window.location.reload()
  }

  const handleSave = () => {
    if (!editedService) return
    const updated = services.map((s) =>
      s.id === editedService.id ? editedService : s,
    )
    setServices(updated)
    localStorage.setItem("services", JSON.stringify(updated))
    setSelectedService({ ...editedService })
    setIsEditing(false)
    window.location.reload()
  }

  const handleModalSave = () => {
    handleSave()
    if (pendingService) {
      setSelectedService({ ...pendingService })
      setEditedService({ ...pendingService })
      setIsEditing(false)
      setPendingService(null)
    }
    setShowModal(false)
  }

  const handleModalDiscard = () => {
    if (pendingService) {
      setSelectedService({ ...pendingService })
      setEditedService({ ...pendingService })
      setIsEditing(false)
      setPendingService(null)
    }
    setShowModal(false)
  }

  const handleModalCancel = () => {
    navigate(`/services/${selectedService?.id}`)
    setPendingService(null)
    setShowModal(false)
  }

  return (
    <div className={styles.servicesContainer}>
      <div className={styles.servicesContainerWrapper}>
        <div className={styles.serviceContainer}>
          {selectedService && editedService && (
            <div className={styles.editPanel}>
              <div className={styles.editContainer}>
                {!isEditing && (
                  <button
                    className={styles.closeButton}
                    onClick={() => {
                      setSelectedService(null)
                      setEditedService(null)
                      setIsEditing(false)
                    }}
                  >
                    ✖
                  </button>
                )}
                <div className={styles.editPart}>
                  {!isEditing ? (
                    <h2>{selectedService.title}</h2>
                  ) : (
                    <div className={styles.editNameContainer}>
                      <p>Название услуги</p>
                      <Input
                        type="text"
                        value={editedService.title}
                        onChange={(e) =>
                          setEditedService({
                            ...editedService,
                            title: e.target.value,
                          })
                        }
                        className={`${styles.editTitleInput} ${styles.editing}`}
                      />
                    </div>
                  )}
                  {!isEditing && (
                    <Icon
                      name="fa-solid fa-pen"
                      className={styles.pencil}
                      onClick={() => {
                        if (isAnimating) return
                        setIsAnimating(true)
                        setTimeout(() => {
                          setIsAnimating(false)
                          setIsEditing(true)
                        }, 800)
                      }}
                    />
                  )}
                </div>
              </div>
              <div
                className={`${styles.form} ${
                  isAnimating
                    ? styles.animateBeforeEdit
                    : isEditing
                      ? styles.editing
                      : ""
                }`}
              >
                <div className={styles.formLeftContain}>
                  <div className={styles.formLeft}>
                    <img
                      src={editedService.image}
                      alt={editedService.title}
                      className={styles.editImage}
                    />
                    <label>Стоимость консультации</label>
                    <Input
                      type="number"
                      value={editedService.price}
                      onChange={(e) =>
                        setEditedService({
                          ...editedService,
                          price: Number(e.target.value),
                        })
                      }
                      readOnly={!isEditing}
                    />
                    <label>Срок действия</label>
                    <Input
                      type="text"
                      value={editedService.duration}
                      onChange={(e) =>
                        setEditedService({
                          ...editedService,
                          duration: e.target.value,
                        })
                      }
                      readOnly={!isEditing}
                    />
                    <label>Количество консультаций</label>
                    <Input
                      type="number"
                      value={editedService.consultations}
                      onChange={(e) =>
                        setEditedService({
                          ...editedService,
                          consultations: Number(e.target.value),
                        })
                      }
                      readOnly={!isEditing}
                    />
                    <label>Услуга врача</label>
                    {isEditing ? (
                      <select
                        value={editedService.doctor}
                        onChange={(e) =>
                          setEditedService({
                            ...editedService,
                            doctor: e.target.value,
                          })
                        }
                        className={styles.select}
                      >
                        {doctors.map((doc, index) => (
                          <option
                            key={index}
                            value={doc}
                            className={styles.doctorOptions}
                          >
                            {doc}
                          </option>
                        ))}
                      </select>
                    ) : (
                      <input
                        type="text"
                        value={editedService.doctor}
                        readOnly
                        className={styles.selectNormal}
                      />
                    )}
                  </div>
                  <div className={styles.descriptionForm}>
                    <label>Описание:</label>
                    <div className={styles.formRight}>
                      <textarea
                        className={styles.descriptionArea}
                        value={editedService.description}
                        onChange={(e) =>
                          setEditedService({
                            ...editedService,
                            description: e.target.value,
                          })
                        }
                        readOnly={!isEditing}
                      />
                    </div>
                  </div>
                </div>
              </div>
              <button
                className={styles.saveButton}
                onClick={handleSave}
                disabled={!isEditing}
              >
                Сохранить
              </button>
              <button className={styles.deleteButton} onClick={handleDelete}>
                Удалить услугу
              </button>
            </div>
          )}
        </div>

        {showModal && (
          <div className={styles.modalOverlay}>
            <div className={styles.modal}>
              <h3>Есть несохранённые изменения</h3>
              <p>Хотите сохранить изменения перед переходом?</p>
              <div className={styles.modalButtons}>
                <button onClick={handleModalSave}>Сохранить</button>
                <button onClick={handleModalDiscard}>Не сохранять</button>
                <button onClick={handleModalCancel}>Отмена</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
