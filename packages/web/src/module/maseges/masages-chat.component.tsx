import { useEffect, useRef, useState } from "react"
import { useNavigate, useLocation, useParams } from "react-router-dom"
import styles from "./masages.module.css"
import Inbox from "../../assets/img/svg/inbox.svg"
import Favorite from "../../assets/img/svg/favorite.svg"
import { Icon } from "../../ui-components/icon/icon.component"

type MessageType = {
  id: number
  name: string
  role: RoleType
  message?: string
  fileUrl?: string
  fileName?: string
  fileType?: string
  time: string
  favorite: boolean
  edited?: boolean
}

type RoleType = "Пациент" | "Врач" | "Админ"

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
    name: "Briggs Anthony",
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

const CustomAudioPlayer: React.FC<{ src: string }> = ({ src }) => {
  const audioRef = useRef<HTMLAudioElement>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [progress, setProgress] = useState(0)
  const [currentTime, setCurrentTime] = useState(0)

  const formatTime = (seconds: number): string => {
    const minutes = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    return `${minutes}:${secs < 10 ? "0" : ""}${secs}`
  }

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    const updateProgress = () => {
      setProgress((audio.currentTime / audio.duration) * 100)
      setCurrentTime(audio.currentTime)
    }

    const handleAudioEnded = () => {
      setIsPlaying(false)
      setProgress(0)
      setCurrentTime(0)
      audio.currentTime = 0
    }

    audio.addEventListener("timeupdate", updateProgress)
    audio.addEventListener("ended", handleAudioEnded)

    return () => {
      audio.removeEventListener("timeupdate", updateProgress)
      audio.removeEventListener("ended", handleAudioEnded)
    }
  }, [])

  const togglePlayPause = () => {
    const audio = audioRef.current
    if (!audio) return

    if (isPlaying) {
      audio.pause()
    } else {
      audio.play().catch((error) => console.error("Playback failed:", error))
    }
    setIsPlaying(!isPlaying)
  }

  const handleProgressChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const audio = audioRef.current
    if (!audio) return

    const newProgress = parseFloat(e.target.value)
    const newTime = (newProgress / 100) * audio.duration
    audio.currentTime = newTime
    setProgress(newProgress)
    setCurrentTime(newTime)
  }

  return (
    <div className={styles.customAudioPlayer}>
      <audio ref={audioRef} src={src} />
      <button
        onClick={togglePlayPause}
        className={styles.playPauseButton}
        aria-label={isPlaying ? "Pause audio" : "Play audio"}
      >
        <Icon
          name={isPlaying ? "fa-solid fa-pause" : "fa-solid fa-play"}
          size="2.1"
          color="#9D9D9D"
        />
      </button>
      <input
        type="range"
        min="0"
        max="100"
        value={progress}
        onChange={handleProgressChange}
        className={styles.progressBar}
        aria-label="Audio progress"
      />
      <span className={styles.timeDisplay}>{formatTime(currentTime)}</span>
    </div>
  )
}

export function ChatMessages() {
  const { id } = useParams<{ id: string }>()
  const [allMessages, setAllMessages] = useState(initialMessages)
  const [chatInput, setChatInput] = useState("")
  const [editingMessageId, setEditingMessageId] = useState<number | null>(null)
  const [menuOpenFor, setMenuOpenFor] = useState<number | null>(null)
  const navigate = useNavigate()
  const location = useLocation()
  const isFavorites = location.pathname.includes("favorite")
  const contentRef = useRef<HTMLDivElement>(null)
  const dropdownMenuRef = useRef<HTMLDivElement>(null)
  const [recording, setRecording] = useState(false)
  const mediaRecorderRef = useRef<MediaRecorder | null>(null)
  const audioChunksRef = useRef<Blob[]>([])
  const streamRef = useRef<MediaStream | null>(null)
  const [showPatients, setShowPatients] = useState(true)
  const [showDoctors, setShowDoctors] = useState(true)
  const [pendingAudioUrl, setPendingAudioUrl] = useState<string | null>(null)

  const user = allMessages.find((msg) => msg.id.toString() === id)

  useEffect(() => {
    if (contentRef.current) {
      contentRef.current.scrollTop = contentRef.current.scrollHeight
    }
  }, [allMessages])

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownMenuRef.current &&
        !dropdownMenuRef.current.contains(event.target as Node)
      ) {
        setMenuOpenFor(null)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  const handleSendMessage = () => {
    if (recording && mediaRecorderRef.current) {
      mediaRecorderRef.current.stop()
      mediaRecorderRef.current.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, {
          type: "audio/webm",
        })
        const audioUrl = URL.createObjectURL(audioBlob)
        setRecording(false)
        audioChunksRef.current = []
        if (streamRef.current) {
          streamRef.current.getTracks().forEach((track) => track.stop())
          streamRef.current = null
        }
        mediaRecorderRef.current = null

        const newAudioMessage: MessageType = {
          id: Date.now(),
          name: "Админ",
          role: "Админ",
          fileUrl: audioUrl,
          fileName: "voice-message.webm",
          fileType: "audio/webm",
          time: new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
          favorite: false,
          edited: false,
        }
        setAllMessages((prev) => {
          const newMessages = [...prev, newAudioMessage]
          return newMessages
        })
      }
      setPendingAudioUrl(null)
      setChatInput("")
      return
    }

    if (pendingAudioUrl) {
      const newAudioMessage: MessageType = {
        id: Date.now(),
        name: "Админ",
        role: "Админ",
        fileUrl: pendingAudioUrl,
        fileName: "voice-message.webm",
        fileType: "audio/webm",
        time: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
        favorite: false,
        edited: false,
      }
      setAllMessages((prev) => {
        const newMessages = [...prev, newAudioMessage]
        return newMessages
      })
      setPendingAudioUrl(null)
      setChatInput("")
      return
    }

    if (editingMessageId && chatInput.trim()) {
      setAllMessages((prev) =>
        prev.map((msg) =>
          msg.id === editingMessageId
            ? { ...msg, message: chatInput, edited: true }
            : msg,
        ),
      )
      setEditingMessageId(null)
      setChatInput("")
      return
    }

    if (chatInput.trim()) {
      const newMessage: MessageType = {
        id: Date.now(),
        name: "Админ",
        role: "Админ",
        message: chatInput,
        time: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
        favorite: false,
        edited: false,
      }
      setAllMessages((prev) => [...prev, newMessage])
      setChatInput("")
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  const handleSendImage = (file: File) => {
    if (file.size > 10 * 1024 * 1024) {
      alert("File size exceeds 10MB limit.")
      return
    }
    const imageUrl = URL.createObjectURL(file)
    const newMessage: MessageType = {
      id: Date.now(),
      name: "Админ",
      role: "Админ",
      fileUrl: imageUrl,
      fileName: file.name,
      fileType: file.type,
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
      favorite: false,
      edited: false,
    }
    setAllMessages((prev) => [...prev, newMessage])
  }

  const handleSendFile = (file: File) => {
    if (file.size > 10 * 1024 * 1024) {
      alert("File size exceeds 10MB limit.")
      return
    }
    const fileUrl = URL.createObjectURL(file)
    const newMessage: MessageType = {
      id: Date.now(),
      name: "Админ",
      role: "Админ",
      fileUrl: fileUrl,
      fileName: file.name,
      fileType: file.type,
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
      favorite: false,
      edited: false,
    }
    setAllMessages((prev) => [...prev, newMessage])
  }

  const handleStartRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      streamRef.current = stream
      const mediaRecorder = new MediaRecorder(stream)
      mediaRecorderRef.current = mediaRecorder
      audioChunksRef.current = []

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data)
        }
      }

      mediaRecorder.start()
      setRecording(true)
      setPendingAudioUrl(null)
    } catch (error) {
      console.error("Failed to start recording:", error)
      setRecording(false)
    }
  }

  const handleCancelRecording = () => {
    if (mediaRecorderRef.current && recording) {
      mediaRecorderRef.current.stop()
      mediaRecorderRef.current = null
      audioChunksRef.current = []
      setRecording(false)
      setPendingAudioUrl(null)
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop())
        streamRef.current = null
      }
    }
  }

  const handleEditMessage = (message: MessageType) => {
    setEditingMessageId(message.id)
    setChatInput(message.message || "")
    setMenuOpenFor(null)
  }

  const handleCancelEdit = () => {
    setEditingMessageId(null)
    setChatInput("")
  }

  const handleDeleteMessage = (messageId: number) => {
    setAllMessages((prev) => prev.filter((msg) => msg.id !== messageId))
    setMenuOpenFor(null)
  }

  const inboxMessages = allMessages.filter((msg) => msg.role !== "Админ")
  const favoriteMessages = inboxMessages.filter((msg) => msg.favorite)

  if (!user) {
    return <div>Пользователь не найден</div>
  }

  const conversationMessages = allMessages.filter(
    (msg) =>
      (msg.id.toString() === id && msg.role !== "Админ") ||
      (msg.name === "Админ" && msg.role === "Админ"),
  )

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
                <img src={Inbox} alt="Входящие" />
                Входящие <span>{inboxMessages.length}</span>
              </li>
              <li
                className={isFavorites ? styles.active : ""}
                onClick={() => navigate("/messages/favorite")}
              >
                <img src={Favorite} alt="Избранные" />
                Избранные <span>{favoriteMessages.length}</span>
              </li>
            </ul>
            <h3>Сортировка</h3>
            <label>
              <input
                type="checkbox"
                className={styles.slibebarInput}
                checked={showPatients}
                onChange={() => setShowPatients((prev) => !prev)}
                aria-label="Показать сообщения от пациентов"
              />
              Пациент
            </label>
            <label>
              <input
                type="checkbox"
                className={styles.slibebarInput}
                checked={showDoctors}
                onChange={() => setShowDoctors((prev) => !prev)}
                aria-label="Показать сообщения от врачей"
              />
              Врач
            </label>
          </aside>
          <div className={styles.chatArea}>
            <div className={styles.chatWrapper}>
              <header className={styles.chatHeader}>
                <div
                  onClick={() => navigate(-1)}
                  className={styles.goBackChat}
                  role="button"
                  aria-label="Вернуться назад"
                >
                  <Icon name="fa-solid fa-chevron-left" />
                </div>
                <div className={styles.chatHeaderNamePart}>
                  <h2>{user.name}</h2>
                  <span className={styles.roleLabel}>{user.role}</span>
                </div>
              </header>

              <div className={styles.messagesArea} ref={contentRef}>
                {conversationMessages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`${styles.messageBubble} ${
                      msg.name === "Админ"
                        ? styles.userBubble
                        : styles.otherBubble
                    }`}
                  >
                    {msg.fileUrl ? (
                      msg.fileType?.startsWith("image/") ? (
                        <img
                          src={msg.fileUrl}
                          alt={msg.fileName || "Изображение"}
                          className={styles.chatImage}
                        />
                      ) : msg.fileType?.startsWith("audio/") ? (
                        <div className={styles.audioMessageWrapper}>
                          <CustomAudioPlayer src={msg.fileUrl} />
                        </div>
                      ) : (
                        <a
                          href={msg.fileUrl}
                          download={msg.fileName}
                          className={styles.fileDownload}
                          aria-label={`Скачать файл ${msg.fileName}`}
                        >
                          📄 {msg.fileName}
                        </a>
                      )
                    ) : (
                      <p className={styles.messageText}>{msg.message}</p>
                    )}

                    <div className={styles.messageActions}>
                      {msg.name === "Админ" && (
                        <button
                          className={styles.menuButton}
                          onClick={() =>
                            setMenuOpenFor(
                              menuOpenFor === msg.id ? null : msg.id,
                            )
                          }
                          aria-label="Открыть меню действий сообщения"
                        >
                          <Icon
                            name="fa-solid fa-ellipsis-v"
                            size="2.1"
                            color="#fff"
                          />
                        </button>
                      )}

                      {menuOpenFor === msg.id && (
                        <div
                          className={styles.dropdownMenu}
                          ref={dropdownMenuRef}
                        >
                          {!msg.fileType?.startsWith("audio/") && (
                            <button
                              onClick={() => handleEditMessage(msg)}
                              aria-label="Редактировать сообщение"
                            >
                              Изменить
                            </button>
                          )}
                          <button
                            onClick={() => handleDeleteMessage(msg.id)}
                            aria-label="Удалить сообщение"
                          >
                            Удалить
                          </button>
                        </div>
                      )}

                      <span className={styles.time}>
                        {msg.edited && (
                          <span className={styles.editedLabel}>изменено </span>
                        )}
                        {msg.time}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <div className={styles.inputArea}>
                <button
                  className={`${styles.sendAudioButton} ${
                    recording ? styles.recording : ""
                  }`}
                  onClick={
                    recording ? handleCancelRecording : handleStartRecording
                  }
                  disabled={editingMessageId !== null}
                  aria-label={recording ? "Остановить запись" : "Начать запись"}
                >
                  {recording ? (
                    <div className={styles.microphoneContainer}>
                      <div className={styles.microphoneIcon}>
                        <Icon
                          name="fa-solid fa-stop"
                          size="2.1"
                          color="#FF3B30"
                        />
                      </div>
                      <div className={styles.wave}></div>
                      <div className={styles.wave}></div>
                      <div className={styles.wave}></div>
                    </div>
                  ) : (
                    <label
                      htmlFor="upload-audio"
                      className={styles.uploadAudio}
                      aria-hidden="true"
                    >
                      <Icon
                        name="fa-solid fa-microphone"
                        size="2.1"
                        color="#9D9D9D"
                      />
                    </label>
                  )}
                </button>

                <textarea
                  placeholder={
                    editingMessageId
                      ? "Редактирование сообщения..."
                      : pendingAudioUrl
                        ? "Аудиосообщение готово к отправке..."
                        : "Напишите сообщение..."
                  }
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  className={styles.chatTextarea}
                  disabled={recording}
                  aria-label="Поле ввода сообщения"
                />
                <input
                  type="file"
                  id="upload-file"
                  style={{ display: "none" }}
                  onChange={(e) => {
                    const file = e.target.files?.[0]
                    if (file) {
                      file.type.startsWith("image/")
                        ? handleSendImage(file)
                        : handleSendFile(file)
                    }
                  }}
                  disabled={recording}
                  aria-hidden="true"
                />
                <label
                  htmlFor="upload-file"
                  className={`${styles.uploadButton} ${
                    recording ? styles.disabledButton : ""
                  }`}
                  aria-label="Прикрепить файл"
                  title={
                    recording ? "Недоступно во время записи" : "Прикрепить файл"
                  }
                >
                  <Icon
                    name="fa-solid fa-paperclip"
                    size="2.1"
                    color={recording ? "#D3D3D3" : "#9D9D9D"}
                  />
                </label>
                <input
                  type="file"
                  accept="image/*"
                  id="upload-image"
                  style={{ display: "none" }}
                  onChange={(e) => {
                    const file = e.target.files?.[0]
                    if (file) handleSendImage(file)
                  }}
                  disabled={recording}
                  aria-hidden="true"
                />
                <label
                  htmlFor="upload-image"
                  className={`${styles.uploadButton} ${
                    recording ? styles.disabledButton : ""
                  }`}
                  aria-label="Прикрепить изображение"
                  title={
                    recording
                      ? "Недоступно во время записи"
                      : "Прикрепить изображение"
                  }
                >
                  <Icon
                    name="fa-solid fa-file-image"
                    size="2.1"
                    color={recording ? "#D3D3D3" : "#9D9D9D"}
                  />
                </label>

                {editingMessageId ? (
                  <>
                    <button
                      className={styles.sendButton}
                      onClick={handleSendMessage}
                      aria-label="Сохранить отредактированное сообщение"
                    >
                      Сохранить
                    </button>
                    <button
                      className={styles.cancelButton}
                      onClick={handleCancelEdit}
                      aria-label="Отменить редактирование"
                    >
                      Отмена
                    </button>
                  </>
                ) : (
                  <button
                    className={styles.sendButton}
                    onClick={() => {
                      handleSendMessage()
                    }}
                    disabled={
                      !chatInput.trim() && !pendingAudioUrl && !recording
                    }
                    aria-label="Отправить сообщение"
                  >
                    Send <Icon name="fa-solid fa-paper-plane" size="2.1" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
