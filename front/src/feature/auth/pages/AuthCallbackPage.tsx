import React, { useEffect, useRef, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'

import { useGitHubAuth } from '../hooks/useGitHubAuth'
import { useAuthStore } from '@/shared/store/authStore'

export const AuthCallbackPage: React.FC = () => {
  // 컴포넌트가 실행되는지 확인하기 위한 즉시 실행 로그
  console.log('🚀 [AuthCallbackPage] Component mounted/rendered')
  console.log('🚀 [AuthCallbackPage] window.location:', {
    href: window.location.href,
    pathname: window.location.pathname,
    search: window.location.search,
  })

  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const { handleCallback, error: authError } = useGitHubAuth()
  const { isAuthenticated } = useAuthStore()
  const [status, setStatus] = useState<'processing' | 'error'>('processing')
  const [errorMessage, setErrorMessage] = useState<string>('')
  const hasProcessedRef = useRef<boolean>(false)

  const code = searchParams.get('code')
  const error = searchParams.get('error')
  const errorDescription = searchParams.get('error_description')

  console.log('🔍 [AuthCallbackPage] Current URL:', window.location.href)
  console.log('🔍 [AuthCallbackPage] searchParams:', {
    code,
    error,
  })
  console.log(
    '🔍 [AuthCallbackPage] API_BASE_URL:',
    import.meta.env.VITE_API_BASE_URL,
  )

  // 인증 성공 시 /chat으로 네비게이션 (상태 변경 감시)
  useEffect(() => {
    if (isAuthenticated && status === 'processing') {
      console.log(
        '[AuthCallback] ✅ Authentication state updated to true, navigating to /chat...',
      )
      navigate('/chat', { replace: true })
    }
  }, [isAuthenticated, status, navigate])

  useEffect(() => {
    // 이미 처리되었으면 스킵
    if (hasProcessedRef.current) {
      console.log('[AuthCallback] Already processed, skipping')
      return
    }

    console.log('[AuthCallback] useEffect triggered:', {
      code,
      error,
      url: window.location.href,
    })

    // Handle GitHub OAuth error
    if (error) {
      console.log('[AuthCallback] GitHub OAuth error:', error)
      setStatus('error')
      setErrorMessage(errorDescription || 'GitHub 인증 중 오류가 발생했습니다.')
      const timer = setTimeout(() => {
        navigate('/auth', { replace: true })
      }, 3000)
      return () => {
        clearTimeout(timer)
      }
    }

    if (!code) {
      console.log('[AuthCallback] No authorization code provided')
      setStatus('error')
      setErrorMessage('인증 코드가 없습니다.')
      const timer = setTimeout(() => {
        navigate('/auth', { replace: true })
      }, 3000)
      return () => {
        clearTimeout(timer)
      }
    }

    // Process OAuth callback with code
    hasProcessedRef.current = true // 처리 시작 플래그 설정

    const processCallback = async () => {
      console.log(
        '[AuthCallback] Starting to process callback with code:',
        code,
      )

      try {
        console.log('[AuthCallback] Calling handleCallback...')
        const success = await handleCallback(code)
        console.log('[AuthCallback] handleCallback result:', success)

        if (!success) {
          const errorMsg = authError || '인증 처리 중 오류가 발생했습니다.'
          console.error('[AuthCallback] Authentication failed:', errorMsg)
          setStatus('error')
          setErrorMessage(errorMsg)
          const timer = setTimeout(() => {
            console.log('[AuthCallback] Redirecting to /auth after error')
            navigate('/auth', { replace: true })
          }, 3000)
          return () => clearTimeout(timer)
        }

        // 성공 시 상태를 감시하는 다른 useEffect에서 처리
        console.log(
          '[AuthCallback] handleCallback successful, waiting for state update...',
        )
      } catch (callbackError) {
        console.error('[AuthCallback] Error during callback:', callbackError)
        const errorMsg =
          callbackError instanceof Error
            ? callbackError.message
            : '인증 처리 중 오류가 발생했습니다.'
        setStatus('error')
        setErrorMessage(errorMsg)
        const timer = setTimeout(() => {
          console.log('[AuthCallback] Redirecting to /auth after exception')
          navigate('/auth', { replace: true })
        }, 3000)
        return () => clearTimeout(timer)
      }
    }

    // 비동기 처리 실행
    processCallback()
  }, [code, error, errorDescription, navigate, handleCallback, authError])

  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 md:px-12 lg:px-16 py-24 bg-[#F2F2F2]">
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-10 blur-3xl bg-[#296CF2]" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full opacity-10 blur-3xl bg-[#296CF2]" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 w-full max-w-md mx-auto text-center">
        <div className="rounded-3xl p-12 bg-white shadow-2xl border border-[#F2F2F2]">
          {status === 'processing' ? (
            <>
              {/* Loading State */}
              <div className="mb-6">
                <div className="inline-flex h-16 w-16 items-center justify-center rounded-full animate-pulse bg-[#296CF2]">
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
              <h2 className="text-2xl font-bold mb-3 text-[#253140]">
                GitHub 연동 중...
              </h2>
              <p className="text-[#253140]/70">잠시만 기다려주세요</p>
            </>
          ) : (
            <>
              {/* Error State */}
              <div className="mb-6">
                <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-[rgba(239,68,68,0.1)]">
                  <svg
                    className="h-8 w-8 text-[#DC2626]"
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
              <h2 className="text-2xl font-bold mb-3 text-[#253140]">
                연동 실패
              </h2>
              <p className="mb-6 text-[#253140]/70">{errorMessage}</p>
              <p className="text-sm text-[#253140]/50">
                로그인 페이지로 돌아갑니다...
              </p>
            </>
          )}
        </div>
      </div>
    </section>
  )
}
