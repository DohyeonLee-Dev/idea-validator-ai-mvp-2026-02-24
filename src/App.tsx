import { Routes, Route } from "react-router-dom"
import Layout from "./components/Layout"
import LandingPage from "./pages/LandingPage"
import DashboardPage from "./pages/DashboardPage"
import ValidatorPage from "./pages/ValidatorPage"
import TrendsPage from "./pages/TrendsPage"
import ReportsPage from "./pages/ReportsPage"

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<LandingPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/validate" element={<ValidatorPage />} />
        <Route path="/trends" element={<TrendsPage />} />
        <Route path="/reports" element={<ReportsPage />} />
      </Route>
    </Routes>
  )
}
