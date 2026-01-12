import styles from "./side-bar.module.css"
import BoxIcon from "../../assets/img/svg/box.svg"
import { Link, useLocation } from "react-router-dom"
import MessagesIcon from "../../assets/img/svg/mesege.svg"
import OrdersIcon from "../../assets/img/svg/Order-Lists.svg"
import DashboardIcon from "../../assets/img/svg/dashboard.svg"
import { Icon } from "../../ui-components/icon/icon.component"
import BoxActiveIcon from "../../assets/img/svg/box-active.svg"
import MessagesActiveIcon from "../../assets/img/svg/mesege-active.svg"
import { useWindowDimensions } from "../../hooks/window-dimensions.hook"
import OrdersActiveIcon from "../../assets/img/svg/Order-Lists-active.svg"
import DashboardActiveIcon from "../../assets/img/svg/dashboard-active.svg"
import classNames from "classnames"

export function SideBar() {
  // ---------------------------------------------------------------------------
  // variables
  // ---------------------------------------------------------------------------

  const location = useLocation()
  const { height: screenHeight } = useWindowDimensions()

  // ---------------------------------------------------------------------------
  return (
    <div className={styles.sidebarNav} style={{ height: screenHeight }}>
      <Link
        to="/"
        className={classNames(
          styles.sidebarIcon,
          location.pathname === "/" ? styles.active : "",
        )}
      >
        <img
          sizes="2.4rem"
          src={location.pathname === "/" ? DashboardActiveIcon : DashboardIcon}
          alt="Dashboard"
        />
      </Link>
      <Link
        to="/services"
        className={classNames(
          styles.sidebarIcon,
          location.pathname.startsWith("/services") ? styles.active : "",
        )}
      >
        <img
          sizes="2.4rem"
          src={
            location.pathname.startsWith("/services") ? BoxActiveIcon : BoxIcon
          }
          alt="Box"
        />
      </Link>
      <Link
        to="/messages/inbox"
        className={classNames(
          styles.sidebarIcon,
          location.pathname.startsWith("/messages") ? styles.active : "",
        )}
      >
        <img
          sizes="2.4rem"
          src={
            location.pathname.startsWith("/messages")
              ? MessagesActiveIcon
              : MessagesIcon
          }
          alt="Messages"
        />
      </Link>
      <Link
        to="/subscription"
        className={classNames(
          styles.sidebarIcon,
          location.pathname.startsWith("/subscription") ? styles.active : "",
        )}
      >
        <img
          sizes="2.4rem"
          src={
            location.pathname === "/subscription"
              ? OrdersActiveIcon
              : OrdersIcon
          }
          alt="Subscription"
        />
      </Link>
      <Link
        to="/doctors"
        className={classNames(
          styles.sidebarIcon,
          location.pathname.startsWith("/doctors")
            ? styles.active
            : styles.inactive,
        )}
      >
        <Icon name="fa-solid fa-users" size="medium" />
      </Link>
    </div>
  )
}
