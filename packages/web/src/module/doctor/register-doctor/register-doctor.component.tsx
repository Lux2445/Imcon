import { v4 as uuidv4 } from "uuid"
import { useEffect, useRef, useState } from "react"
import { useParams, useNavigate } from "react-router-dom"
import styles from "./register-doctor.module.css"
import { DoctorType } from "../../types/doctor.types"
import user from "../../../assets/images/user.png"
import { Input } from "../../../ui-components/input/input.component"
import { Icon } from "../../../ui-components/icon/icon.component"
import { toast } from "react-hot-toast"

export function RegisterDoctor() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const fileInputRef = useRef<HTMLInputElement | null>(null)

  const [doctors, setDoctors] = useState<DoctorType[]>([])
  const [selectedDoctor, setSelectedDoctor] = useState<DoctorType | null>(null)
  const [editedDoctor, setEditedDoctor] = useState<DoctorType | null>(null)
  const [confirmPassword, setConfirmPassword] = useState<string>("")
  const [isEditing, setIsEditing] = useState(false)
  const [isAnimating, setIsAnimating] = useState(false)
  const [showModal, setShowModal] = useState(false)
  const [pendingDoctor, setPendingDoctor] = useState<DoctorType | null>(null)
  const [errors, setErrors] = useState<{
    fullNameError: string
    specialtyError: string
    experienceError: string
    passwordError: string
    confirmPasswordError: string
    phoneError: string
    aboutError: string
  }>({
    fullNameError: "",
    specialtyError: "",
    experienceError: "",
    passwordError: "",
    confirmPasswordError: "",
    phoneError: "",
    aboutError: "",
  })

  useEffect(() => {
    const stored = localStorage.getItem("doctors")
    if (stored) {
      setDoctors(JSON.parse(stored))
    }
  }, [])

  useEffect(() => {
    if (!id) {
      setSelectedDoctor(null)
      setEditedDoctor({
        id: "",
        fullName: "",
        specialty: "",
        experience: "",
        password: "",
        phone: "",
        about: "",
        image: "",
      })
      setConfirmPassword("")
      setIsEditing(true)
      return
    }
    const found = doctors.find((doc) => doc.id === id)
    if (!found) return

    const hasChanges =
      editedDoctor &&
      JSON.stringify(editedDoctor) !== JSON.stringify(selectedDoctor)

    if (hasChanges) {
      setPendingDoctor(found)
      setShowModal(true)
    } else {
      setSelectedDoctor(found)
      setEditedDoctor(found)
      setConfirmPassword(found.password)
      setIsEditing(false)
      setPendingDoctor(null)
    }
  }, [id, doctors])

  const handleSave = () => {
    if (!editedDoctor) return

    setErrors({
      fullNameError: "",
      specialtyError: "",
      experienceError: "",
      passwordError: "",
      confirmPasswordError: "",
      phoneError: "",
      aboutError: "",
    })

    if (editedDoctor.fullName === "") {
      setErrors({ ...errors, fullNameError: "Заполните это поле" })
      return
    }
    if (editedDoctor.specialty === "") {
      setErrors({ ...errors, specialtyError: "Заполните это поле" })
      return
    }
    if (editedDoctor.experience === "") {
      setErrors({ ...errors, experienceError: "Заполните это поле" })
      return
    }
    if (editedDoctor.phone === "") {
      setErrors({
        ...errors,
        phoneError: "Введите свой действительный номер телефона",
      })
      return
    }
    if (editedDoctor.about === "") {
      setErrors({ ...errors, aboutError: "Заполните это поле" })
      return
    }
    if (editedDoctor.password === "") {
      setErrors({
        ...errors,
        passwordError: "Введите ваш пароль, он должен содержать 8 символов",
      })
      return
    }
    if (confirmPassword !== editedDoctor.password) {
      setErrors({ ...errors, confirmPasswordError: "Пароли не совпадают" })
      return
    }

    let updatedDoctors: DoctorType[]
    if (id) {
      updatedDoctors = doctors.map((doc) =>
        doc.id === id ? { ...editedDoctor, id } : doc,
      )
      toast("Доктор успешно обновлен!", {
        icon: <Icon name="fa-solid fa-circle-check" color="orange" />,
      })
    } else {
      const newDoctor: DoctorType = {
        id: uuidv4(),
        fullName: editedDoctor.fullName,
        specialty: editedDoctor.specialty,
        experience: editedDoctor.experience,
        password: editedDoctor.password,
        phone: editedDoctor.phone,
        about: editedDoctor.about,
        image: editedDoctor.image,
      }
      updatedDoctors = [...doctors, newDoctor]
      toast.success("Доктор успешно зарегистрирован!")
    }

    setDoctors(updatedDoctors)
    localStorage.setItem("doctors", JSON.stringify(updatedDoctors))
    setSelectedDoctor({ ...editedDoctor, id: id || uuidv4() })
    setIsEditing(false)
    window.location.reload()
  }

  const handleDelete = () => {
    if (!selectedDoctor) return
    const updatedDoctors = doctors.filter((doc) => doc.id !== selectedDoctor.id)
    setDoctors(updatedDoctors)
    localStorage.setItem("doctors", JSON.stringify(updatedDoctors))
    setSelectedDoctor(null)
    setEditedDoctor(null)
    setConfirmPassword("")
    setIsEditing(false)
    toast("Доктор успешно удален", {
      icon: <Icon name="fa-solid fa-trash-can" color="red" />,
    })
    window.location.reload()
  }

  const handleModalSave = () => {
    handleSave()
    if (pendingDoctor) {
      setSelectedDoctor({ ...pendingDoctor })
      setEditedDoctor({ ...pendingDoctor })
      setConfirmPassword(pendingDoctor.password)
      setIsEditing(false)
      setPendingDoctor(null)
    }
    setShowModal(false)
  }

  const handleModalDiscard = () => {
    if (pendingDoctor) {
      setSelectedDoctor({ ...pendingDoctor })
      setEditedDoctor({ ...pendingDoctor })
      setConfirmPassword(pendingDoctor.password)
      setIsEditing(false)
      setPendingDoctor(null)
    }
    setShowModal(false)
  }

  const handleModalCancel = () => {
    navigate(`/doctors/${selectedDoctor?.id}`)
    setPendingDoctor(null)
    setShowModal(false)
  }

  const handleImageClick = () => {
    if (isEditing) {
      fileInputRef.current?.click()
    }
  }

  return (
    <div className={styles.content}>
      <div
        className={`${styles.contentForm} ${isAnimating ? styles.animateBeforeEdit : ""}`}
      >
        <div className={styles.formContainer}>
          <div className={styles.formHeader}>
            <div className={styles.formTitle}>
              <div className={styles.iconDirections}>
                <div className={styles.doctorFormImage}>
                  <img
                    src={editedDoctor?.image || user}
                    alt="Doctor Image"
                    onClick={handleImageClick}
                    style={{ cursor: isEditing ? "pointer" : "default" }}
                  />
                  {isEditing && (
                    <div
                      className={styles.editButton}
                      onClick={() => fileInputRef.current?.click()}
                    >
                      <Icon
                        name="fa-solid fa-pen"
                        size="small"
                        color="#FFFFFF"
                      />
                    </div>
                  )}
                  <input
                    type="file"
                    hidden={true}
                    style={{ display: "none" }}
                    ref={fileInputRef}
                    onChange={(e) => {
                      const file = e.target.files?.[0]
                      if (file) {
                        const reader = new FileReader()
                        reader.onloadend = () => {
                          setEditedDoctor({
                            ...editedDoctor,
                            image: reader.result as string,
                          } as DoctorType)
                        }
                        reader.readAsDataURL(file)
                      }
                    }}
                  />
                  {!isEditing && selectedDoctor && (
                    <div
                      className={styles.editButton}
                      onClick={() => {
                        if (isAnimating) return
                        setIsAnimating(true)
                        setTimeout(() => {
                          setIsAnimating(false)
                          setIsEditing(true)
                        }, 800)
                      }}
                    >
                      <Icon
                        name="fa-solid fa-pen"
                        size="small"
                        color="#FFFFFF"
                      />
                    </div>
                  )}
                </div>
              </div>
              <div className={styles.newIconDirection}>
                {!isEditing && selectedDoctor ? (
                  <Input
                    type="text"
                    label="ФИО"
                    placeholder="Введите ФИО"
                    value={editedDoctor?.fullName || ""}
                    error={errors.fullNameError}
                    onValueChange={(e) => {
                      setErrors({ ...errors, fullNameError: "" })
                      setEditedDoctor({
                        ...editedDoctor,
                        fullName: e,
                      } as DoctorType)
                    }}
                    readOnly
                  />
                ) : (
                  <Input
                    type="text"
                    label="ФИО"
                    placeholder="Введите ФИО"
                    value={editedDoctor?.fullName || ""}
                    error={errors.fullNameError}
                    onValueChange={(e) => {
                      setErrors({ ...errors, fullNameError: "" })
                      setEditedDoctor({
                        ...editedDoctor,
                        fullName: e,
                      } as DoctorType)
                    }}
                    readOnly={!isEditing}
                  />
                )}
                <Input
                  type="text"
                  label="Специальность"
                  placeholder="Введите специальность"
                  value={editedDoctor?.specialty || ""}
                  error={errors.specialtyError}
                  onValueChange={(e) => {
                    setErrors({ ...errors, specialtyError: "" })
                    setEditedDoctor({
                      ...editedDoctor,
                      specialty: e,
                    } as DoctorType)
                  }}
                  readOnly={!isEditing}
                />
                <Input
                  type="text"
                  label="Опыт работы"
                  placeholder="Введите срок вашей практики"
                  value={editedDoctor?.experience || ""}
                  error={errors.experienceError}
                  onValueChange={(e) => {
                    setErrors({ ...errors, experienceError: "" })
                    setEditedDoctor({
                      ...editedDoctor,
                      experience: e,
                    } as DoctorType)
                  }}
                  readOnly={!isEditing}
                />
                <Input
                  type="password"
                  label="Пароль"
                  placeholder="**********"
                  value={editedDoctor?.password || ""}
                  error={errors.passwordError}
                  onValueChange={(e) => {
                    setErrors({ ...errors, passwordError: "" })
                    setEditedDoctor({
                      ...editedDoctor,
                      password: e,
                    } as DoctorType)
                  }}
                  readOnly={!isEditing}
                />
                <Input
                  label="Повторить пароль"
                  type="password"
                  required={true}
                  placeholder="**********"
                  value={confirmPassword}
                  error={errors.confirmPasswordError}
                  onValueChange={(e) => {
                    setErrors({ ...errors, confirmPasswordError: "" })
                    setConfirmPassword(e)
                  }}
                  readOnly={!isEditing}
                />
              </div>
            </div>
            <div className={styles.contactDetails}>
              <Input
                type="number"
                label="Номер телефона"
                placeholder="Введите номер телефона"
                value={editedDoctor?.phone || ""}
                error={errors.phoneError}
                onValueChange={(e) => {
                  setErrors({ ...errors, phoneError: "" })
                  setEditedDoctor({
                    ...editedDoctor,
                    phone: e,
                  } as DoctorType)
                }}
                readOnly={!isEditing}
              />
              <label className={styles.label}>О себе</label>
              <textarea
                value={editedDoctor?.about || ""}
                onChange={(e) => {
                  setErrors({ ...errors, aboutError: "" })
                  setEditedDoctor({
                    ...editedDoctor,
                    about: e.target.value,
                  } as DoctorType)
                }}
                readOnly={!isEditing}
                rows={25}
                className={styles.textarea}
                placeholder="Напишите коротко о себе"
              />
            </div>
          </div>

          <div className={styles.profileButton}>
            <button
              className={styles.createButton}
              onClick={handleSave}
              disabled={!isEditing}
            >
              {id ? "Сохранить" : "Создать профиль"}
            </button>
            {id && (
              <span className={styles.removeButton} onClick={handleDelete}>
                Удалить доктора
              </span>
            )}
          </div>
        </div>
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
  )
}
