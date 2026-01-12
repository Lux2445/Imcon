import classNames from "classnames"
import styles from "./input.module.css"
import { Icon } from "../icon/icon.component"
import { CSSProperties, useEffect, useState } from "react"

export function Input({
  containerClassName,
  wrapperClassName,
  label,
  required = false,
  type,
  editable,
  description,
  showErrorText = true,
  error,
  info = false,
  context,
  contextClassName,
  isEditable,
  iconClassName,
  onIconClick,
  onValueChange,
  autofocus,
  onEscape,
  onEnter,
  validation,
  inputRef,
  ...otherProps
}: {
  containerClassName?: string
  wrapperClassName?: string
  label?: string
  editable?: boolean
  isEditable?: boolean
  required?: boolean
  type: React.HTMLInputTypeAttribute
  description?: string
  showErrorText?: boolean
  error?: string
  info?: boolean
  context?: string
  contextClassName?: string | undefined
  iconClassName?: string | undefined
  iconStyle?: CSSProperties
  onIconClick?: () => void
  onValueChange?: (value: string) => void
  autofocus?: boolean
  onEscape?: () => any
  onEnter?: () => any
  validation?: {
    condition: (value: string) => boolean
    errorMessage: string
  }
  inputRef?: React.MutableRefObject<HTMLInputElement | null>
} & React.InputHTMLAttributes<HTMLInputElement>) {
  // ---------------------------------------------------------------------------
  // variables
  // ---------------------------------------------------------------------------

  const [edit, setEdit] = useState<boolean>(false)
  const [isFocused, setFocused] = useState<boolean>(false)
  const [isHovered, setIsHovered] = useState<boolean>(false)
  const [showPassword, setShowPassword] = useState<boolean>(false)
  const [inputType, setInputType] = useState<
    React.HTMLInputTypeAttribute | undefined
  >()

  // ---------------------------------------------------------------------------
  // effects
  // ---------------------------------------------------------------------------

  useEffect(() => {
    setInputType(type)
  }, [type])

  // ---------------------------------------------------------------------------
  return (
    <div
      className={classNames({
        [containerClassName ? containerClassName : ""]: true,
        [styles.container]: true,
      })}
    >
      {/* --------------------------------------------------------------------------- */}
      {/* LABEL */}
      {/* --------------------------------------------------------------------------- */}

      {label && (
        <>
          <span
            className={styles.label}
            style={otherProps.disabled ? { color: "#A0ACB0" } : {}}
          >
            {label}
          </span>
        </>
      )}

      <div
        className={classNames({
          [styles.inputWrapper]: true,
          [styles.focused]: isFocused == true,
          [styles.error]: error,
          [wrapperClassName ? wrapperClassName : ""]: wrapperClassName,
        })}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        style={otherProps.disabled ? { background: "#F7F7F7" } : {}}
      >
        {/* --------------------------------------------------------------------------- */}
        {/* INPUT */}
        {/* --------------------------------------------------------------------------- */}

        <input
          ref={inputRef}
          type={inputType}
          readOnly={editable && !edit}
          onChange={
            onValueChange
              ? (e) => {
                  onValueChange(e.target.value)
                }
              : undefined
          }
          {...otherProps}
          onFocus={() => {
            setFocused(true)
          }}
          onBlur={() => {
            setFocused(false)
          }}
        />

        {editable && isHovered && !isEditable && (
          <div
            className={styles.editIconWrapper}
            onClick={() => {
              setEdit(true)
              setTimeout(() => {
                inputRef?.current?.focus()
              }, 100)
            }}
          >
            <Icon
              name="fa-solid fa-edit"
              color="#6B7280"
              className={styles.editIcon}
            />
          </div>
        )}

        {/* --------------------------------------------------------------------------- */}
        {/* EYE FOR PASSWORD */}
        {/* --------------------------------------------------------------------------- */}

        {type === "password" && (
          <>
            <div className={styles.iconEyeWrapper}>
              {!showPassword ? (
                <i
                  onClick={() => {
                    setShowPassword(!showPassword)
                    setInputType("text")
                  }}
                  className="far fa-eye-slash"
                  style={{ cursor: "pointer" }}
                />
              ) : (
                <i
                  onClick={() => {
                    setShowPassword(!showPassword)
                    setInputType("password")
                  }}
                  className="far fa-eye"
                  style={{ cursor: "pointer" }}
                />
              )}
            </div>
          </>
        )}

        {type === "search" && (
          <>
            <div className={styles.iconEyeWrapper}>
              <i
                onClick={onIconClick}
                className={iconClassName}
                style={{ cursor: "pointer" }}
              />
            </div>
          </>
        )}
      </div>

      {/* --------------------------------------------------------------------------- */}
      {/* DESCRIPTION */}
      {/* --------------------------------------------------------------------------- */}

      {description && <span className={styles.description}>{description}</span>}

      {/* --------------------------------------------------------------------------- */}
      {/* ERROR */}
      {/* --------------------------------------------------------------------------- */}

      {error && showErrorText && (
        <span className={styles.errorText}>{error}</span>
      )}
    </div>
  )
}
