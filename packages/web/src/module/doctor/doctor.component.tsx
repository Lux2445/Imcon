import styles from "./doctor.module.css"
import user from "../../assets/images/user.png"
import { Outlet, useNavigate } from "react-router-dom"
import { useEffect, useState } from "react"
import { DoctorType } from "../types/doctor.types"

export function Doctor() {
  // ---------------------------------------------------------------------------
  // variables
  // ---------------------------------------------------------------------------
  const navigate = useNavigate()
  const [doctors, setDoctors] = useState<DoctorType[]>([])

  // ---------------------------------------------------------------------------
  // Effects
  // ---------------------------------------------------------------------------

  useEffect(() => {
    const stored = localStorage.getItem("doctors")
    if (stored) {
      setDoctors(JSON.parse(stored))
    }
  }, [])

  // ---------------------------------------------------------------------------
  return (
    <section className={styles.main}>
      <div className={styles.section}>
        <h1>Врачи</h1>
        <article className={styles.content}>
          <button
            className={styles.addDoctorButton}
            onClick={() => navigate("/doctors/register")}
          >
            Добавить врача
          </button>
          <h2 className={styles.doctorTitle}>Список врачей</h2>
          <div className={styles.doctorsFlow}>
            {doctors.length === 0 ? (
              <p>Докторов пока нет</p>
            ) : (
              doctors.map((doc) => (
                <div
                  key={doc.id}
                  className={styles.doctorSidebarInfo}
                  onClick={() => navigate(`/doctors/register/${doc.id}`)}
                >
                  <img
                    className={styles.doctorImage}
                    src={doc.image || user}
                    alt="Doctor"
                  />
                  <div className={styles.doctorTitleAndDesc}>
                    <h2 className={styles.doctorName}>{doc.fullName}</h2>
                    <span style={{ fontSize: "15px", color: "#222222" }}>
                      {doc.specialty}
                    </span>
                    <span style={{ fontSize: "10px", color: "#222222" }}>
                      {doc.experience}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </article>
      </div>
      <div className={styles.doctorForm}>
        <Outlet />
      </div>
    </section>
  )
}
