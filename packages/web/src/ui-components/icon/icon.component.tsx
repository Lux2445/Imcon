import classNames from "classnames"
import styles from "./icon.module.css"

export function Icon({
  hidden,
  className,
  name,
  size = "medium",
  bg = false,
  danger = false,
  color,
  onClick,
  clickable,
  iconRef,
  style = {},
}: {
  hidden?: boolean
  className?: string
  color?: string
  name: string
  size?: "small" | "medium" | "large" | "big" | "2.1" | "2.4"
  bg?: boolean
  danger?: boolean
  clickable?: boolean
  onClick?: (event: React.MouseEvent<HTMLElement, MouseEvent>) => any
  iconRef?: React.MutableRefObject<any | null>
  style?: React.CSSProperties
}) {
  const fontSize =
    size === "small"
      ? "1.2rem"
      : size === "medium"
        ? "1.8rem"
        : size === "large"
          ? "3.4rem"
          : size === "big"
            ? "5rem"
            : size + "rem"

  const Icon = (
    <i
      ref={iconRef}
      hidden={hidden}
      onClick={onClick}
      color={color}
      style={{
        fontSize: fontSize,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: color,
        lineHeight: "normal",
        ...style,
      }}
      className={classNames(name, className, {
        [styles.bg]: bg === true,
        [styles.danger]: danger === true,
        [styles.hover]: clickable ? true : false,
      })}
    />
  )

  return Icon
}
