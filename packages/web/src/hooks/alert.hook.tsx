import { useContext } from "react"
import { AlertContext } from "../provider/alert/alert.context"

export function useAlert() {
  return useContext(AlertContext)
}
