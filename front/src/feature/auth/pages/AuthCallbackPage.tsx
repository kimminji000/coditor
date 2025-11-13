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
  const startTimeRef = useRef<number>(0)
  const isMountedRef = useRef<boolean>(true)

  const code = searchParams.get('code')
  const error = searchParams.get('error')
  const errorDescription = searchParams.get('error_description')

  useEffect(() => {
    // 컴포넌트 마운트 상태 추적
    isMountedRef.current = true

    // 이미 처리되었으면 스킵
    if (hasProcessedRef.current) {
      if (import.meta.env.DEV) {
        console.log(
          '[AuthCallback] ⚠️ Already processed, skipping duplicate execution',
        )
      }
      return
    }

    // 성능 측정 시작
    startTimeRef.current = performance.now()

    if (import.meta.env.DEV) {
      console.log('[AuthCallback] 🚀 Starting callback processing', {
        hasCode: !!code,
        hasError: !!error,
        errorDescription,
        timestamp: new Date().toISOString(),
      })
    }

    // Handle GitHub OAuth error
    if (error) {
      hasProcessedRef.current = true
      const elapsedTime = performance.now() - startTimeRef.current

      if (import.meta.env.DEV) {
        console.error('[AuthCallback] ❌ GitHub OAuth error detected', {
          error,
          errorDescription,
          elapsedTime: `${elapsedTime.toFixed(2)}ms`,
        })
      }

      setStatus('error')
      setErrorMessage(errorDescription || 'GitHub 인증 중 오류가 발생했습니다.')
      timerRef.current = setTimeout(() => {
        if (import.meta.env.DEV) {
          console.log('[AuthCallback] 🔄 Redirecting to /auth after error')
        }
        if (isMountedRef.current) {
          navigate('/auth', { replace: true })
        } else {
          window.location.href = '/auth'
        }
      }, 3000)
      return () => {
        if (timerRef.current) {
          clearTimeout(timerRef.current)
        }
      }
    }

    if (!code) {
      hasProcessedRef.current = true
      const elapsedTime = performance.now() - startTimeRef.current

      if (import.meta.env.DEV) {
        console.error('[AuthCallback] ❌ No authorization code provided', {
          elapsedTime: `${elapsedTime.toFixed(2)}ms`,
        })
      }

      setStatus('error')
      setErrorMessage('인증 코드가 없습니다.')
      timerRef.current = setTimeout(() => {
        if (import.meta.env.DEV) {
          console.log('[AuthCallback] 🔄 Redirecting to /auth (no code)')
        }
        if (isMountedRef.current) {
          navigate('/auth', { replace: true })
        } else {
          window.location.href = '/auth'
        }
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
      const apiStartTime = performance.now()

      try {
        if (import.meta.env.DEV) {
          console.log('[AuthCallback] 📡 Calling handleCallback API...', {
            codeLength: code.length,
            codePrefix: code.substring(0, 8),
          })
        }

        const success = await handleCallback(code)

        const apiElapsedTime = performance.now() - apiStartTime
        const totalElapsedTime = performance.now() - startTimeRef.current

        // 성공 여부를 명확히 로깅
        console.log('[AuthCallback] handleCallback result:', success)
        console.log('[AuthCallback] isMounted:', isMountedRef.current)
        console.log('[AuthCallback] isNavigating:', isNavigatingRef.current)

        if (!success) {
          const errorMsg = authError || '인증 처리 중 오류가 발생했습니다.'

          if (import.meta.env.DEV) {
            console.error('[AuthCallback] ❌ Authentication failed', {
              error: errorMsg,
              apiResponseTime: `${apiElapsedTime.toFixed(2)}ms`,
              totalTime: `${totalElapsedTime.toFixed(2)}ms`,
            })
          }

          if (isMountedRef.current) {
            setStatus('error')
            setErrorMessage(errorMsg)
            timerRef.current = setTimeout(() => {
              if (import.meta.env.DEV) {
                console.log(
                  '[AuthCallback] 🔄 Redirecting to /auth after failure',
                )
              }
              if (isMountedRef.current) {
                navigate('/auth', { replace: true })
              } else {
                window.location.href = '/auth'
              }
            }, 3000)
          }
          return
        }

        // 성공 시 즉시 /chat으로 리다이렉트 (무조건 실행)
        if (!isNavigatingRef.current) {
          isNavigatingRef.current = true

          console.log(
            '[AuthCallback] ✅ Authentication successful, navigating to /chat',
            {
              apiResponseTime: `${apiElapsedTime.toFixed(2)}ms`,
              totalTime: `${totalElapsedTime.toFixed(2)}ms`,
              isMounted: isMountedRef.current,
            },
          )

          // 컴포넌트가 언마운트되었어도 무조건 리다이렉트
          // window.location.href를 우선 사용하여 확실하게 리다이렉트
          if (isMountedRef.current) {
            try {
              navigate('/chat', { replace: true })
              console.log('[AuthCallback] navigate() called')
            } catch (navError) {
              console.error(
                '[AuthCallback] navigate() failed, using window.location:',
                navError,
              )
              window.location.href = '/chat'
            }
          } else {
            console.log(
              '[AuthCallback] Component unmounted, using window.location.href',
            )
            window.location.href = '/chat'
          }
        } else {
          console.warn(
            '[AuthCallback] ⚠️ Navigation already in progress, but forcing redirect anyway',
          )
          // 이미 네비게이션이 진행 중이어도 강제로 리다이렉트
          window.location.href = '/chat'
        }
      } catch (callbackError) {
        const apiElapsedTime = performance.now() - apiStartTime
        const totalElapsedTime = performance.now() - startTimeRef.current
        const errorMsg =
          callbackError instanceof Error
            ? callbackError.message
            : '인증 처리 중 오류가 발생했습니다.'

        if (import.meta.env.DEV) {
          console.error(
            '[AuthCallback] ❌ Exception during callback processing',
            {
              error: errorMsg,
              stack:
                callbackError instanceof Error
                  ? callbackError.stack
                  : undefined,
              apiResponseTime: `${apiElapsedTime.toFixed(2)}ms`,
              totalTime: `${totalElapsedTime.toFixed(2)}ms`,
            },
          )
        }

        if (isMountedRef.current) {
          setStatus('error')
          setErrorMessage(errorMsg)
          timerRef.current = setTimeout(() => {
            if (import.meta.env.DEV) {
              console.log(
                '[AuthCallback] 🔄 Redirecting to /auth after exception',
              )
            }
            if (isMountedRef.current) {
              navigate('/auth', { replace: true })
            } else {
              window.location.href = '/auth'
            }
          }, 3000)
        }
      }
    }

    processCallback()

    // Cleanup function
    return () => {
      isMountedRef.current = false
      if (timerRef.current) {
        if (import.meta.env.DEV) {
          console.log(
            '[AuthCallback] 🧹 Cleanup: clearing timer and marking as unmounted',
          )
        }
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
