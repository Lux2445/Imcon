import { useEffect, useRef, useState } from "react"
import styles from "./masages.module.css"
import { useNavigate } from "react-router-dom"
import Search from "../../assets/img/svg/search.svg"
import Star from "../../assets/img/svg/Star.svg"
import StarActive from "../../assets/img/svg/StarActive.svg"
import Inbox from "../../assets/img/svg/inbox.svg"
import Favorite from "../../assets/img/svg/favorite.svg"

type MessageType = {
  id: number
  name: string
  role: "Пациент" | "Врач"
  message: string
  time: string
  favorite: boolean
}

const initialFavoriteMessages: MessageType[] = [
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
]

export function MessagesFavorite() {
  const [search, setSearch] = useState("")
  const [showPatients, setShowPatients] = useState(true)
  const [showDoctors, setShowDoctors] = useState(true)
  const [messages, setMessages] = useState<MessageType[]>(
    initialFavoriteMessages,
  )
  const [currentPage, setCurrentPage] = useState(1)
  const [itemsPerPage, setItemsPerPage] = useState(10)
  const containerRef = useRef<HTMLDivElement | null>(null)
  const navigate = useNavigate()

  const toggleFavorite = (id: number) => {
    setMessages((prev) =>
      prev.map((msg) =>
        msg.id === id ? { ...msg, favorite: !msg.favorite } : msg,
      ),
    )
  }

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

  const favoriteMessages = messages.filter((m) => m.favorite)

  const filteredMessages = favoriteMessages.filter((m) => {
    const matchesSearch = m.name.toLowerCase().includes(search.toLowerCase())
    const matchesRole =
      (showPatients && m.role === "Пациент") ||
      (showDoctors && m.role === "Врач")
    return matchesSearch && matchesRole
  })

  useEffect(() => {
    if (containerRef.current) {
      const containerHeight = containerRef.current.clientHeight
      const itemHeight = 64
      const calculatedItemsPerPage = Math.floor(containerHeight / itemHeight)
      setItemsPerPage(calculatedItemsPerPage)
    }
  }, [containerRef.current])

  const totalPages = Math.ceil(filteredMessages.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const endIndex = startIndex + itemsPerPage
  const currentItems = filteredMessages.slice(startIndex, endIndex)

  const inboxCount = messages.length
  const favoriteCount = favoriteMessages.length

  return (
    <div className={styles.containerMessages}>
      <h1>Сообщения</h1>
      <div className={styles.wrapper}>
        <div className={styles.wrapperContainer}>
          <aside className={styles.sidebarMessages}>
            <h2>Сообщения</h2>
            <ul>
              <li onClick={() => navigate("/messages/inbox")}>
                <img src={Inbox} alt="#" />
                Входящие <span>{inboxCount}</span>
              </li>
              <li
                className={styles.active}
                onClick={() => navigate("/messages/favorite")}
              >
                <img src={Favorite} alt="#" />
                Избранные <span>{favoriteCount}</span>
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
          <main className={styles.content}>
            <div className={styles.searchBar}>
              <img src={Search} alt="" />
              <input
                type="text"
                placeholder="Поиск"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <div className={styles.messagesList} ref={containerRef}>
              {currentItems.map((msg) => (
                <div
                  key={msg.id}
                  className={styles.messageItem}
                  onClick={() => navigate(`/messages/${msg.id}`)}
                  style={{ cursor: "pointer" }}
                >
                  <div className={styles.messageItemConteaxt}>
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
                        msg.role === "Пациент" ? styles.patient : styles.doctor
                      }
                    >
                      {msg.role}
                    </span>
                    <div className={styles.messageTextComponent}>
                      {msg.message}
                    </div>
                  </div>
                  <span className={styles.time}>{msg.time}</span>
                </div>
              ))}
            </div>
          </main>
        </div>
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
            &#8249;
          </button>
          <div className={styles.paginationDivider}></div>
          <button
            className={styles.paginationButton}
            onClick={handleNextPage}
            disabled={currentPage === totalPages}
          >
            &#8250;
          </button>
        </div>
      </div>
    </div>
  )
}
