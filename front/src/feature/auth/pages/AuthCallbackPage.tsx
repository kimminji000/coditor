import React, { useEffect, useRef, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'

import { useGitHubAuth } from '../hooks/useGitHubAuth'

export const AuthCallbackPage: React.FC = () => {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const { handleCallback, error: authError } = useGitHubAuth()
  const [status, setStatus] = useState<'processing' | 'error'>('processing')
  const [errorMessage, setErrorMessage] = useState<string>('')
  const hasProcessedRef = useRef<boolean>(false)
  const isNavigatingRef = useRef<boolean>(false)
  const timerRef = useRef<NodeJS.Timeout | null>(null)

  const code = searchParams.get('code')
  const error = searchParams.get('error')
  const errorDescription = searchParams.get('error_description')

  useEffect(() => {
    // 이미 처리되었으면 스킵
    if (hasProcessedRef.current) {
      return
    }

    // Handle GitHub OAuth error
    if (error) {
      hasProcessedRef.current = true
      setStatus('error')
      setErrorMessage(
        errorDescription || 'GitHub 인증 중 오류가 발생했습니다.',
      )
      timerRef.current = setTimeout(() => {
        navigate('/auth', { replace: true })
      }, 3000)
      return () => {
        if (timerRef.current) {
          clearTimeout(timerRef.current)
        }
      }
    }

    if (!code) {
      hasProcessedRef.current = true
      setStatus('error')
      setErrorMessage('인증 코드가 없습니다.')
      timerRef.current = setTimeout(() => {
        navigate('/auth', { replace: true })
      }, 3000)
      return () => {
        if (timerRef.current) {
          clearTimeout(timerRef.current)
        }
      }
    }

    // Process OAuth callback with code
    hasProcessedRef.current = true

    const processCallback = async () => {
      try {
        const success = await handleCallback(code)

        if (!success) {
          const errorMsg =
            authError || '인증 처리 중 오류가 발생했습니다.'
          setStatus('error')
          setErrorMessage(errorMsg)
          timerRef.current = setTimeout(() => {
            navigate('/auth', { replace: true })
          }, 3000)
          return
        }

        // 성공 시 즉시 /chat으로 리다이렉트
        if (!isNavigatingRef.current) {
          isNavigatingRef.current = true
          navigate('/chat', { replace: true })
        }
      } catch (callbackError) {
        const errorMsg =
          callbackError instanceof Error
            ? callbackError.message
            : '인증 처리 중 오류가 발생했습니다.'
        setStatus('error')
        setErrorMessage(errorMsg)
        timerRef.current = setTimeout(() => {
          navigate('/auth', { replace: true })
        }, 3000)
      }
    }

    processCallback()

    // Cleanup function
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current)
      }
    }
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
