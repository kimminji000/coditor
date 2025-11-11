import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { BrandingSection } from '@components/auth/BrandingSection'
import { AuthTabs } from '@components/auth/AuthTabs'
import { LoginForm } from '@components/auth/LoginForm'
import { SignupForm } from '@components/auth/SignupForm'
import { Typography } from '@components/common'
import { toast } from '@/utils/toast'

/**
 * AuthPage Component
 * Main authentication page with login/signup
 */
export const AuthPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'login' | 'signup'>('login')

  // Read initial tab from URL query
  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const tab = params.get('tab')
    if (tab === 'signup' || tab === 'login') {
      setActiveTab(tab)
    }
  }, [])

  // Update URL when tab changes
  const handleTabChange = (tab: 'login' | 'signup') => {
    setActiveTab(tab)
    const url = new URL(window.location.href)
    url.searchParams.set('tab', tab)
    window.history.pushState({}, '', url.toString())
  }

  const handleLoginSuccess = () => {
    toast.success('로그인 성공!')
    // PublicOnlyRoute will automatically redirect to dashboard
  }

  const handleSignupSuccess = () => {
    toast.success('회원가입 성공!')
    // PublicOnlyRoute will automatically redirect to dashboard
  }

  return (
    <div className="min-h-screen flex">
      {/* Left Side - Branding */}
      <BrandingSection />

      {/* Right Side - Auth Forms */}
      <div className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8 py-12 bg-gray-50 dark:bg-gray-900">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md"
        >
          {/* Mobile Logo */}
          <div className="lg:hidden text-center mb-8">
            <Typography variant="display" className="text-3xl mb-2">
              SSArchive
            </Typography>
            <Typography variant="body" color="muted">
              SSAFY 프로젝트 아카이빙
            </Typography>
          </div>

          {/* Welcome Text */}
          <div className="mb-8">
            <Typography variant="h2" className="mb-2">
              {activeTab === 'login' ? '다시 오신 것을 환영합니다' : '시작하기'}
            </Typography>
            <Typography variant="body" color="muted">
              {activeTab === 'login'
                ? '계정에 로그인하여 프로젝트를 관리하세요'
                : '새 계정을 만들어 프로젝트 관리를 시작하세요'}
            </Typography>
          </div>

          {/* Tabs */}
          <AuthTabs
            activeTab={activeTab}
            onTabChange={handleTabChange}
            className="mb-8"
          />

          {/* Forms */}
          <AnimatePresence mode="wait">
            {activeTab === 'login' ? (
              <motion.div
                key="login"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.3 }}
              >
                <LoginForm onSuccess={handleLoginSuccess} />
              </motion.div>
            ) : (
              <motion.div
                key="signup"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <SignupForm onSuccess={handleSignupSuccess} />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Footer */}
          <div className="mt-8 text-center">
            <Typography variant="bodySmall" color="muted">
              {activeTab === 'login' ? '계정이 없으신가요?' : '이미 계정이 있으신가요?'}{' '}
              <button
                onClick={() =>
                  handleTabChange(activeTab === 'login' ? 'signup' : 'login')
                }
                className="text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300 font-medium"
              >
                {activeTab === 'login' ? '회원가입' : '로그인'}
              </button>
            </Typography>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default AuthPage
