import { createContext } from "react"

export type AlertContextType = {
  push: ({
    text,
    type,
  }: {
    text: string
    type: "success" | "simple" | "danger"
  }) => void
}

export const AlertContext = createContext<AlertContextType>({
  push() {},
})
