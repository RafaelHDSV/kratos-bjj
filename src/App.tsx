import { LegalPage, NotFoundPage } from '@vieira/institucional'
import { Navigate, Route, Routes } from 'react-router-dom'
import { LandingPage } from '@/pages/LandingPage'
import { AdminDashboardPage } from '@/pages/admin/AdminDashboardPage'
import { AdminLoginPage } from '@/pages/admin/AdminLoginPage'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<AdminLoginPage />} />
      <Route path="/admin" element={<AdminDashboardPage />} />
      <Route path="/admin/login" element={<Navigate to="/login" replace />} />
      <Route path="/privacidade" element={<LegalPage kind="privacy" />} />
      <Route path="/termos" element={<LegalPage kind="terms" />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}
