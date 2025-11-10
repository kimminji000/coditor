import { Routes, Route, Navigate } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { useAuthStore } from '@/stores'
import { PageTransition } from '@/components/common/PageTransition'

// Pages
import { OnboardingPage } from '@/pages/OnboardingPage'
import { AuthPage } from '@/pages/AuthPage'
import { DashboardPage } from '@/pages/DashboardPage'
import { GrowthReportPage } from '@/pages/GrowthReportPage'
import { SettingsPage } from '@/pages/SettingsPage'
import { NotFoundPage } from '@/pages/NotFoundPage'

/**
 * Protected Route Component
 * Redirects to login if not authenticated
 */
function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAuthStore()

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }

  return <>{children}</>
}

/**
 * Public Only Route Component
 * Redirects to dashboard if already authenticated
 */
function PublicOnlyRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAuthStore()

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />
  }

  return <>{children}</>
}

/**
 * Application Routes
 * Centralized routing configuration with page transitions
 */
export function AppRoutes() {
  return (
    <AnimatePresence mode="wait">
      <Routes>
        {/* Public Routes */}
        <Route
          path="/onboarding"
          element={
            <PublicOnlyRoute>
              <PageTransition variant="fade">
                <OnboardingPage />
              </PageTransition>
            </PublicOnlyRoute>
          }
        />

        <Route
          path="/login"
          element={
            <PublicOnlyRoute>
              <PageTransition variant="scale">
                <AuthPage />
              </PageTransition>
            </PublicOnlyRoute>
          }
        />

        {/* Protected Routes */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <PageTransition variant="fade">
                <DashboardPage />
              </PageTransition>
            </ProtectedRoute>
          }
        />

        <Route
          path="/growth-report"
          element={
            <ProtectedRoute>
              <PageTransition variant="slide-left">
                <GrowthReportPage />
              </PageTransition>
            </ProtectedRoute>
          }
        />

        <Route
          path="/settings/*"
          element={
            <ProtectedRoute>
              <PageTransition variant="slide-right">
                <SettingsPage />
              </PageTransition>
            </ProtectedRoute>
          }
        />

        {/* Redirects */}
        <Route path="/" element={<Navigate to="/dashboard" replace />} />

        {/* 404 Not Found */}
        <Route
          path="*"
          element={
            <PageTransition variant="fade">
              <NotFoundPage />
            </PageTransition>
          }
        />
      </Routes>
    </AnimatePresence>
  )
}

export default AppRoutes
