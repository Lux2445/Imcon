import { Routes, Route } from "react-router-dom"
import { Doctor } from "../../module/doctor/doctor.component"
// import { SidebarMessages } from "../../module/maseges/massag"
import { Messages } from "../../module/maseges/masages.component"
import { Services } from "../../module/services/services.component"
import { Statistic } from "../../module/statistic/statistic.component"
import { AddService } from "../../module/services/add-services.component"
import { ChatMessages } from "../../module/maseges/masages-chat.component"
import { MainServices } from "../../module/services/mainservices.component"
import { PageNotFound } from "../../module/page-not-found/page-not-found.component"
import { MessagesFavorite } from "../../module/maseges/masages-favorite.component"
import { DashboardMain } from "../../module/dashboard-main/dashboard-main.component"
import { Subscription } from "../../module/subscription-list/subscription-list.component"
import { RegisterDoctor } from "../../module/doctor/register-doctor/register-doctor.component"

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<DashboardMain />}>
        <Route path="/" element={<Statistic />} />
        <Route path="/services" element={<MainServices />} />

        <Route path="/services" element={<MainServices />}>
          <Route path="/services/add" element={<AddService />}></Route>
          <Route path="/services/:id" element={<Services />} />
        </Route>

        <Route path="/messages/:id" element={<ChatMessages />} />
        <Route path="/messages/inbox" element={<Messages />} />
        <Route path="/messages/favorite" element={<MessagesFavorite />} />
        <Route path="/subscription" element={<Subscription />} />

        <Route path="/doctors" element={<Doctor />}>
          <Route path="register" element={<RegisterDoctor />} />
          <Route path="register/:id" element={<RegisterDoctor />} />
        </Route>
      </Route>
      <Route path="*" element={<PageNotFound />} />
    </Routes>
  )
}
