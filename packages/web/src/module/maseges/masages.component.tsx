import { useState, useEffect, useRef } from "react"
import { useNavigate, useLocation } from "react-router-dom"
import styles from "./masages.module.css"
import Search from "../../assets/img/svg/search.svg"
import Star from "../../assets/img/svg/Star.svg"
import StarActive from "../../assets/img/svg/StarActive.svg"
import Inbox from "../../assets/img/svg/inbox.svg"
import Favorite from "../../assets/img/svg/favorite.svg"

type MessageType = {
  id: number
  name: string
  role: ReleType
  message: string
  time: string
  favorite: boolean
}

type ReleType = "Пациент" | "Врач"

const initialMessages: MessageType[] = [
  {
    id: 1,
    name: "Jullu Jalal",
    role: "Пациент",
    message: "Our Bachelor of Commerce program is ACBSP-accredited.",
    time: "8:38",
    favorite: false,
  },
  {
    id: 2,
    name: "Minerva Barnett",
    role: "Пациент",
    message: "Get Best Advertiser In Your Side Pocket",
    time: "8:13",
    favorite: false,
  },
  {
    id: 3,
    name: "Peter Lewis",
    role: "Пациент",
    message: "Vacation Home Rental Success",
    time: "9:52",
    favorite: false,
  },
  {
    id: 4,
    name: "Anthony Briggs",
    role: "Пациент",
    message: "Free Classifieds Using Them To Promote Your Stuff Online",
    time: "12:02",
    favorite: false,
  },
  {
    id: 5,
    name: "Briggs Anthony ",
    role: "Пациент",
    message: "Free Classifieds Using Them To Promote Your Stuff Online",
    time: "12:02",
    favorite: true,
  },
  {
    id: 6,
    name: "Nurov Yosin",
    role: "Пациент",
    message: "Free Classifieds Using Them To Promote Your Stuff Online",
    time: "12:02",
    favorite: true,
  },
  {
    id: 7,
    name: "Adam Smit",
    role: "Пациент",
    message: "Free Classifieds Using Them To Promote Your Stuff Online",
    time: "12:02",
    favorite: true,
  },
  {
    id: 8,
    name: "Clifford Morgan",
    role: "Врач",
    message: "Enhance Your Brand Potential With Giant Advertising Blimps",
    time: "12:13",
    favorite: true,
  },
  {
    id: 9,
    name: "Clifford Morgan",
    role: "Врач",
    message: "Enhance Your Brand Potential With Giant Advertising Blimps",
    time: "12:13",
    favorite: false,
  },
  {
    id: 10,
    name: "Clifford Morgan",
    role: "Врач",
    message: "Enhance Your Brand Potential With Giant Advertising Blimps",
    time: "12:13",
    favorite: false,
  },
  {
    id: 11,
    name: "Clifford Morgan",
    role: "Врач",
    message: "Enhance Your Brand Potential With Giant Advertising Blimps",
    time: "12:13",
    favorite: false,
  },
  {
    id: 12,
    name: "Clifford Morgan",
    role: "Врач",
    message: "Enhance Your Brand Potential With Giant Advertising Blimps",
    time: "12:13",
    favorite: false,
  },
  {
    id: 13,
    name: "Clifford Morgan",
    role: "Врач",
    message: "Enhance Your Brand Potential With Giant Advertising Blimps",
    time: "12:13",
    favorite: false,
  },
  {
    id: 14,
    name: "Clifford Morgan",
    role: "Врач",
    message: "Enhance Your Brand Potential With Giant Advertising Blimps",
    time: "12:13",
    favorite: false,
  },
]

export function Messages() {
  const [search, setSearch] = useState("")
  const [showPatients, setShowPatients] = useState(true)
  const [showDoctors, setShowDoctors] = useState(true)
  const [allMessages, setAllMessages] = useState(initialMessages)

  const navigate = useNavigate()
  const location = useLocation()

  const isFavorites = location.pathname.includes("favorite")

  const toggleFavorite = (id: number) => {
    setAllMessages((prev) =>
      prev.map((msg) =>
        msg.id === id ? { ...msg, favorite: !msg.favorite } : msg,
      ),
    )
  }

  const filteredMessages = allMessages.filter((m) => {
    const matchesSearch = m.name.toLowerCase().includes(search.toLowerCase())
    const matchesRole =
      (showPatients && m.role === "Пациент") ||
      (showDoctors && m.role === "Врач")
    const matchesFavorite = !isFavorites || m.favorite
    return matchesSearch && matchesRole && matchesFavorite
  })

  const contentRef = useRef<HTMLDivElement>(null)
  const [itemsPerPage, setItemsPerPage] = useState(1)
  const [currentPage, setCurrentPage] = useState(1)

  useEffect(() => {
    const calculateItemsPerPage = () => {
      if (contentRef.current) {
        const containerHeight = contentRef.current.clientHeight
        const itemHeight = 60
        const padding = 40
        const maxItems = Math.floor((containerHeight - padding) / itemHeight)
        setItemsPerPage(maxItems > 0 ? maxItems : 1)
      }
    }

    calculateItemsPerPage()
    window.addEventListener("resize", calculateItemsPerPage)
    return () => window.removeEventListener("resize", calculateItemsPerPage)
  }, [])

  const totalPages = Math.ceil(filteredMessages.length / itemsPerPage)
  const paginatedMessages = filteredMessages.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage,
  )

  const handlePrevPage = () => {
    if (currentPage > 1) {
      setCurrentPage((prev) => prev - 1)
    }
  }

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage((prev) => prev + 1)
    }
  }

  const startIndex = (currentPage - 1) * itemsPerPage + 1
  const endIndex = Math.min(currentPage * itemsPerPage, filteredMessages.length)

  return (
    <div className={styles.containerMessages}>
      <h1>Сообщения</h1>
      <div className={styles.wrapper}>
        <div className={styles.wrapperContainer}>
          <aside className={styles.sidebarMessages}>
            <h2>Сообщения</h2>
            <ul>
              <li
                className={!isFavorites ? styles.active : ""}
                onClick={() => navigate("/messages/inbox")}
              >
                <img src={Inbox} alt="#" />
                Входящие <span>{allMessages.length}</span>
              </li>
              <li
                className={isFavorites ? styles.active : ""}
                onClick={() => navigate("/messages/favorite")}
              >
                <img src={Favorite} alt="#" />
                Избранные{" "}
                <span>{allMessages.filter((msg) => msg.favorite).length}</span>
              </li>
            </ul>
            <h3>Сортировка</h3>
            <label>
              <input
                type="checkbox"
                className={styles.slibebarInput}
                checked={showPatients}
                onChange={() => setShowPatients((prev) => !prev)}
              />{" "}
              Пациент
            </label>
            <label>
              <input
                type="checkbox"
                className={styles.slibebarInput}
                checked={showDoctors}
                onChange={() => setShowDoctors((prev) => !prev)}
              />{" "}
              Врач
            </label>
          </aside>
          <main className={styles.content} ref={contentRef}>
            <div className={styles.searchBar}>
              <img src={Search} alt="" />
              <input
                type="text"
                placeholder="Поиск"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value)
                  setCurrentPage(1)
                }}
              />
            </div>
            <div className={styles.messagesList}>
              {paginatedMessages.map((msg) => (
                <div key={msg.id}>
                  <div
                    className={styles.messageItem}
                    onClick={() => navigate(`/messages/${msg.id}`)}
                    style={{ cursor: "pointer" }}
                  >
                    <div>
                      <img
                        className={
                          msg.favorite ? styles.starFavorite : styles.star
                        }
                        src={msg.favorite ? StarActive : Star}
                        alt="Favorite Icon"
                        onClick={(e) => {
                          e.stopPropagation()
                          toggleFavorite(msg.id)
                        }}
                        style={{ cursor: "pointer" }}
                      />
                      <span className={styles.name}>{msg.name}</span>
                    </div>
                    <div className={styles.centerContent}>
                      <span
                        className={
                          msg.role === "Пациент"
                            ? styles.patient
                            : styles.doctor
                        }
                      >
                        {msg.role}
                      </span>
                      <div className={styles.messageTextComponent}>
                        {msg.message}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className={styles.pagination}>
              <span className={styles.paginationText}>
                Показать {startIndex}-{endIndex} из {filteredMessages.length}
              </span>
              <div className={styles.paginationControls}>
                <button
                  className={styles.paginationButton}
                  onClick={handlePrevPage}
                  disabled={currentPage === 1}
                >
                  ‹
                </button>
                <div className={styles.paginationDivider}></div>
                <button
                  className={styles.paginationButton}
                  onClick={handleNextPage}
                  disabled={currentPage === totalPages}
                >
                  ›
                </button>
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  )
}
