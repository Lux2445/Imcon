import styles from "./services.module.css"
import { useNavigate } from "react-router-dom"
import React, { useState, useRef } from "react"
import { Icon } from "../../ui-components/icon/icon.component"
import { Input } from "../../ui-components/input/input.component"
import { Button } from "../../ui-components/button/button.component"

type ServiceType = {
  id: number
  title: string
  description: string
  price: number | null
  duration: string
  consultations: number | null
  doctor: string
  image: string | null
}

export function AddService() {
  // ---------------------------------------------------------------------------
  // variables
  // ---------------------------------------------------------------------------

  const [newService, setNewService] = useState<ServiceType>({
    id: Date.now(),
    title: "",
    description: "",
    price: null,
    duration: "",
    consultations: null,
    doctor: "",
    image: null,
  })

  const navigate = useNavigate()
  const fileInputRef = useRef<HTMLInputElement | null>(null)
  const textareaRef = useRef<HTMLTextAreaElement | null>(null)

  const doctors = [
    "Фаррух Рахимов",
    "Алина Джураева",
    "Мухаммад Саидов",
    "Нигина Набиева",
  ]

  // ---------------------------------------------------------------------------
  // functions
  // ---------------------------------------------------------------------------

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        const img = new Image()
        img.onload = () => {
          setNewService({
            ...newService,
            image: reader.result as string,
          })
        }
        img.src = reader.result as string
      }
      reader.readAsDataURL(file)
    }
  }

  const triggerFileInput = () => {
    fileInputRef.current?.click()
  }

  const handleSave = () => {
    if (
      !newService.price ||
      !newService.image ||
      !newService.consultations ||
      newService.title.trim() === "" ||
      newService.doctor.trim() === "" ||
      newService.duration.trim() === "" ||
      newService.description.trim() === ""
    ) {
      return true
    }

    const stored = localStorage.getItem("services")
    const existing = stored ? JSON.parse(stored) : []
    const updated = [...existing, newService]
    localStorage.setItem("services", JSON.stringify(updated))
    navigate("/services")
    window.location.reload()
  }

  // ---------------------------------------------------------------------------
  return (
    <div className={styles.wrapper}>
      <div className={styles.wrapContainer}>
        <Input
          type="text"
          label="Название услуги"
          placeholder="Введите название "
          value={newService.title}
          onValueChange={(value) => {
            setNewService((prev) => ({ ...prev, title: value }))
          }}
        />
        <div className={styles.container}>
          <div className={styles.formLeft}>
            <div className={styles.uploadContainer} onClick={triggerFileInput}>
              {newService.image ? (
                <img
                  src={newService.image}
                  alt="Загрузить изображение"
                  className={styles.uploadIcon}
                />
              ) : (
                <Icon
                  size="big"
                  name={"fa-solid fa-images"}
                  className={styles.uploadIcon}
                />
              )}

              <input
                type="file"
                accept="image/*"
                ref={fileInputRef}
                onChange={handleImageChange}
                style={{ display: "none" }}
              />
            </div>

            <div className={styles.inputContainer}>
              <Input
                type="number"
                label="Стоимость консультации"
                placeholder="Введите стоимость"
                value={newService.price ? newService.price : ""}
                onValueChange={(value) => {
                  setNewService((prev) => ({ ...prev, price: Number(value) }))
                }}
              />

              <Input
                type="text"
                label="Срок действия"
                placeholder="Введите срок действия"
                value={newService.duration}
                onValueChange={(value) => {
                  setNewService((prev) => ({ ...prev, duration: value }))
                }}
              />

              <Input
                type="text"
                label="Количество консультаций"
                placeholder="Введите количество консультаций"
                value={newService.consultations ? newService.consultations : ""}
                onValueChange={(value) => {
                  setNewService((prev) => ({
                    ...prev,
                    consultations: Number(value),
                  }))
                }}
              />

              <div className={styles.selectContainer}>
                <label>Услуга врача</label>
                <select
                  value={newService.doctor}
                  onChange={(e) =>
                    setNewService((prev) => ({
                      ...prev,
                      doctor: e.target.value,
                    }))
                  }
                  className={styles.doctorChange}
                >
                  {!newService.doctor && (
                    <option value="">Выберите врача из списка</option>
                  )}
                  {doctors.map((doc, index) => (
                    <option key={index} value={doc}>
                      {doc}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
          <div className={styles.descriptionContainer}>
            <p>Описание:</p>
            <div className={styles.description}>
              <textarea
                ref={textareaRef}
                value={newService.description}
                onChange={(e) => {
                  setNewService((prev) => ({
                    ...prev,
                    description: e.target.value,
                  }))
                }}
                className={styles.autoAddTextarea}
              />
            </div>
          </div>
        </div>
      </div>

      <Button
        className={styles.saveAddButton}
        onClick={handleSave}
        disabled={
          !newService.price ||
          !newService.image ||
          !newService.consultations ||
          newService.title.trim() === "" ||
          newService.doctor.trim() === "" ||
          newService.duration.trim() === "" ||
          newService.description.trim() === ""
        }
      >
        Сохранить
      </Button>
    </div>
  )
}
