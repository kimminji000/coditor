import { useCallback, useState } from 'react'

import { exchangeCode, getGitHubLoginUrl } from '@/shared/api/authApi'
import type { ExchangeCodeResponse } from '@/shared/api/types/auth'
import { useAuthStore } from '@/shared/store/authStore'

interface AuthState {
  isLoading: boolean
  error: string | null
}

interface GitHubUserInfo {
  uuid: string
  name: string
  nickname: string
}

interface UseGitHubAuthReturn extends AuthState {
  handleGitHubLogin: () => void
  handleCallback: (code: string) => Promise<boolean>
}

export const useGitHubAuth = (): UseGitHubAuthReturn => {
  const [authState, setAuthState] = useState<AuthState>({
    isLoading: false,
    error: null,
  })
  const { setAuth, setLoading } = useAuthStore()

  const handleGitHubLogin = useCallback(() => {
    try {
      setAuthState({ isLoading: true, error: null })

      const githubLoginUrl = getGitHubLoginUrl()
      window.location.href = githubLoginUrl
    } catch (error) {
      setAuthState({
        isLoading: false,
        error:
          error instanceof Error
            ? error.message
            : '로그인 중 오류가 발생했습니다.',
      })
    }
  }, [])

  const persistAuth = useCallback(
    (data: ExchangeCodeResponse) => {
      const userInfo: GitHubUserInfo = {
        uuid: data.userUuid,
        name: data.name,
        nickname: data.nickname,
      }

      setAuth(data.accessToken, userInfo)
    },
    [setAuth],
  )

  const handleCallback = useCallback(
    async (code: string) => {
      setAuthState({ isLoading: true, error: null })
      setLoading(true)

      try {
        // 백엔드 API 호출 시 상세 로깅
        console.log('[OAuth] Attempting token exchange with code:', {
          codePrefix: code.substring(0, 8),
          codeLength: code.length,
          timestamp: new Date().toISOString(),
          apiBaseUrl: import.meta.env.VITE_API_BASE_URL,
        })

        const response = await exchangeCode({ code })

        // 응답 상태 로깅 (개발 환경에서만)
        if (import.meta.env.DEV) {
          console.log('[OAuth] Exchange response:', {
            ok: response.ok,
            status: response.status,
            hasData: !!response.data,
            errorMessage: response.error?.message,
          })
        }

        if (!response.ok || !response.data) {
          // 에러 상세 정보 구성
          const errorDetails = response.error?.details as
            | Record<string, unknown>
            | undefined
          let detailedMessage =
            response.error?.message || '토큰 교환에 실패했습니다.'

          // 백엔드 응답에 따른 구체적인 에러 메시지
          if (response.status === 404) {
            detailedMessage =
              'OAuth 토큰 교환 엔드포인트를 찾을 수 없습니다. 백엔드 API를 확인해주세요.'
          } else if (response.status === 400) {
            detailedMessage = `잘못된 요청입니다: ${errorDetails?.error || response.error?.message || '인증 코드가 올바르지 않습니다.'}`
          } else if (response.status === 401) {
            detailedMessage = '인증에 실패했습니다. 다시 로그인해주세요.'
          } else if (response.status === 500) {
            detailedMessage =
              '서버 오류가 발생했습니다. 잠시 후 다시 시도해주세요.'
          }

          throw new Error(detailedMessage)
        }

        // 성공 시 인증 정보 저장
        console.log('[OAuth] Persisting authentication data...')
        persistAuth(response.data)

        if (import.meta.env.DEV) {
          console.log('[OAuth] Authentication successful:', {
            userUuid: response.data.userUuid,
            nickname: response.data.nickname,
          })
        }

        console.log('[OAuth] ✅ Token exchange completed successfully')
        setAuthState({ isLoading: false, error: null })
        return true
      } catch (error) {
        // 네트워크 오류나 기타 예외 처리
        let message = '인증 처리 중 오류가 발생했습니다.'

        if (error instanceof Error) {
          message = error.message

          // 네트워크 오류 감지
          if (
            error.message.includes('네트워크') ||
            error.message.includes('Failed to fetch')
          ) {
            message = '네트워크 연결을 확인해주세요.'
          }
        }

        if (import.meta.env.DEV) {
          console.error('[OAuth] Authentication error:', {
            message,
            error: error instanceof Error ? error.stack : error,
          })
        }

        console.log('[OAuth] ❌ Token exchange failed:', message)
        setAuthState({
          isLoading: false,
          error: message,
        })

        return false
      } finally {
        // 모든 경우에 로딩 상태 완료
        setLoading(false)
      }
    },
    [persistAuth, setLoading],
  )

  return {
    ...authState,
    handleGitHubLogin,
    handleCallback,
  }
}
