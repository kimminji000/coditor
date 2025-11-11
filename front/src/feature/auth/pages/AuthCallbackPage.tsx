import React, { useEffect, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useGitHubAuth } from '../hooks/useGitHubAuth'

export const AuthCallbackPage: React.FC = () => {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const { handleCallback } = useGitHubAuth()
  const [status, setStatus] = useState<'processing' | 'error'>('processing')
  const [errorMessage, setErrorMessage] = useState<string>('')

  useEffect(() => {
    const code = searchParams.get('code')
    const state = searchParams.get('state')
    const error = searchParams.get('error')
    const errorDescription = searchParams.get('error_description')

    // Handle GitHub OAuth error
    if (error) {
      setStatus('error')
      setErrorMessage(
        errorDescription || 'GitHub 인증 중 오류가 발생했습니다.'
      )
      setTimeout(() => navigate('/auth'), 3000)
      return
    }

    // Validate required parameters
    if (!code || !state) {
      setStatus('error')
      setErrorMessage('잘못된 인증 요청입니다.')
      setTimeout(() => navigate('/auth'), 3000)
      return
    }

    // Process OAuth callback
    try {
      handleCallback(code, state)

      // TODO: Backend integration - After successful token exchange
      // navigate('/dashboard')

      // Temporary: Show success message and redirect
      setTimeout(() => {
        console.log('OAuth callback processed successfully')
        // For now, redirect to home since dashboard doesn't exist yet
        navigate('/')
      }, 2000)
    } catch (err) {
      setStatus('error')
      setErrorMessage('인증 처리 중 오류가 발생했습니다.')
      setTimeout(() => navigate('/auth'), 3000)
    }
  }, [searchParams, navigate, handleCallback])

  return (
    <section
      className="relative min-h-screen flex items-center justify-center px-6 md:px-12 lg:px-16 py-24"
      style={{ backgroundColor: '#F2F2F2' }}
    >
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-10 blur-3xl"
          style={{ backgroundColor: '#296CF2' }}
        />
        <div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full opacity-10 blur-3xl"
          style={{ backgroundColor: '#296CF2' }}
        />
      </div>

      {/* Main Content */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 w-full max-w-md mx-auto text-center"
      >
        <div
          className="rounded-3xl p-12 bg-white shadow-2xl"
          style={{ border: '1px solid #F2F2F2' }}
        >
          {status === 'processing' ? (
            <>
              {/* Loading State */}
              <div className="mb-6">
                <div
                  className="inline-flex h-16 w-16 items-center justify-center rounded-full animate-pulse"
                  style={{ backgroundColor: '#296CF2' }}
                >
                  <svg
                    className="animate-spin h-8 w-8 text-white"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    />
                  </svg>
                </div>
              </div>
              <h2
                className="text-2xl font-bold mb-3"
                style={{ color: '#253140' }}
              >
                GitHub 연동 중...
              </h2>
              <p style={{ color: '#253140', opacity: 0.7 }}>
                잠시만 기다려주세요
              </p>
            </>
          ) : (
            <>
              {/* Error State */}
              <div className="mb-6">
                <div
                  className="inline-flex h-16 w-16 items-center justify-center rounded-full"
                  style={{ backgroundColor: 'rgba(239, 68, 68, 0.1)' }}
                >
                  <svg
                    className="h-8 w-8"
                    style={{ color: '#DC2626' }}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </div>
              </div>
              <h2
                className="text-2xl font-bold mb-3"
                style={{ color: '#253140' }}
              >
                연동 실패
              </h2>
              <p
                className="mb-6"
                style={{ color: '#253140', opacity: 0.7 }}
              >
                {errorMessage}
              </p>
              <p className="text-sm" style={{ color: '#253140', opacity: 0.5 }}>
                로그인 페이지로 돌아갑니다...
              </p>
            </>
          )}
        </div>
      </motion.div>
    </section>
  )
}
