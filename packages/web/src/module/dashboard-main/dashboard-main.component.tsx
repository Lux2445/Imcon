import { Outlet } from "react-router-dom"
import styles from "./dashboard-main.module.css"
import { SideBar } from "../side-bar/side-bar.component"
import { Header } from "../header/header.component"
import { useWindowDimensions } from "../../hooks/window-dimensions.hook"

export function DashboardMain() {
  // ---------------------------------------------------------------------------
  // variables
  // ---------------------------------------------------------------------------

  const { width: screenWidth, height: screenHeight } = useWindowDimensions()

  // ---------------------------------------------------------------------------
  return (
    <div
      className={styles.dashboardContainer}
      style={{ width: screenWidth, height: screenHeight }}
    >
      {/* --------------------------------------------------------------------------- */}
      {/* HEADER */}
      {/* --------------------------------------------------------------------------- */}
      <Header />

      <div style={{ display: "flex" }}>
        {/* --------------------------------------------------------------------------- */}
        {/* SIDEBAR */}
        {/* --------------------------------------------------------------------------- */}
        <SideBar />

        {/* --------------------------------------------------------------------------- */}
        {/* DASHBOARD */}
        {/* --------------------------------------------------------------------------- */}

        <Outlet />
      </div>
    </div>
  )
}
