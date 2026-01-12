import classNames from "classnames"
import { PropsWithChildren } from "react"
import styles from "./button.styles.module.css"
import { memoComponent } from "../memo-component/memo-component.component"

export const Button = memoComponent(
  "Button",
  function ({
    iconName,
    children,
    title,
    mode = "primary",
    ...otherProps
  }: PropsWithChildren<
    {
      iconName?: string
      title?: string
      mode?: "primary"
      // | "primary-long"
      // | "primary-small"
      // | "simple"
      // | "link"
      // | "linkDanger"
      // | "send"
      // | "voice"
      // | "stop-record"
      // | "file"
      // | "danger"
    } & React.ButtonHTMLAttributes<HTMLButtonElement>
  >) {
    return (
      <button
        type="button"
        {...otherProps}
        className={classNames(otherProps.className, {
          [styles.button]: true,
          [styles.primary]: mode === "primary",
          // [styles.simple]: mode === "simple",
          // [styles.link]: mode === "link",
          // [styles.linkDanger]: mode === "linkDanger",
          // [styles.danger]: mode === "danger",
          // [styles.send]:
          //   mode === "send" || mode === "voice" || mode === "stop-record",
        })}
      >
        {iconName && <i className={classNames(iconName, styles.icon)} />}
        {children}
      </button>
    )
  },
)
