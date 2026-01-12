import "./styles/font-faces.css"
import "./styles/font-awesome.css"
import "./styles/global.module.css"
import { App } from "./app/app.component"
import { createRoot } from "react-dom/client"
import { BrowserRouter } from "react-router-dom"
createRoot(document.getElementById("root")!).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>,
)
