import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom"
import { AppLayout } from "@/app/layouts/AppLayout"
import { LandingPage } from "@/features/marketing/LandingPage"
import { DashboardPage } from "@/features/dashboard/DashboardPage"
import { AuthPage } from "@/features/auth/AuthPage"

export function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/signup" element={<AuthPage />} />
        <Route path="/signin" element={<AuthPage />} />
        <Route path="/forgot" element={<AuthPage />} />
        <Route path="/reset" element={<AuthPage />} />
        <Route path="/verify" element={<AuthPage />} />
        <Route path="/onboarding" element={<AuthPage />} />
        <Route element={<AppLayout />}>
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/accounts" element={<DashboardPage />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
