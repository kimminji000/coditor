import { useState } from 'react'

import { exchangeCode } from '@/shared/api/authApi'
import { TOKEN_STORAGE_KEY, USER_INFO_STORAGE_KEY } from '@/shared/api/config'

interface AuthState {
  isLoading: boolean
  error: string | null
}

export const useGitHubAuth = () => {
  const [authState, setAuthState] = useState<AuthState>({
    isLoading: false,
    error: null,
  })

  const handleGitHubLogin = () => {
    try {
      setAuthState({ isLoading: true, error: null })

      // Generate CSRF protection state
      const state = crypto.randomUUID()
      sessionStorage.setItem('oauth_state', state)

      // TODO: Backend integration - Replace with API call
      // const response = await fetch('/api/auth/github/url', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify({ state }),
      // })
      // const { authUrl } = await response.json()
      // window.location.href = authUrl

      // Temporary: Direct GitHub OAuth for development
      const clientId = import.meta.env.VITE_GITHUB_CLIENT_ID
      const redirectUri =
        import.meta.env.VITE_GITHUB_REDIRECT_URI ||
        `${window.location.origin}/auth/callback`
      const scope = 'read:user user:email'

      if (!clientId) {
        throw new Error(
          'GitHub Client ID가 설정되지 않았습니다. 환경 변수를 확인해주세요.',
        )
      }

      const authUrl = new URL('https://github.com/login/oauth/authorize')
      authUrl.searchParams.set('client_id', clientId)
      authUrl.searchParams.set('redirect_uri', redirectUri)
      authUrl.searchParams.set('scope', scope)
      authUrl.searchParams.set('state', state)

      window.location.href = authUrl.toString()
    } catch (error) {
      setAuthState({
        isLoading: false,
        error:
          error instanceof Error
            ? error.message
            : '로그인 중 오류가 발생했습니다.',
      })
    }
  }

  const handleCallback = async (code: string, state: string) => {
    try {
      setAuthState({ isLoading: true, error: null })

      // CSRF 상태값 검증
      const savedState = sessionStorage.getItem('oauth_state')

      if (state !== savedState) {
        throw new Error('보안 검증에 실패했습니다. 다시 시도해주세요.')
      }

      // GitHub 인증 코드를 백엔드에서 access token으로 교환
      const response = await exchangeCode({ code })

      if (!response.ok || !response.data) {
        throw new Error(response.error?.message || '토큰 교환에 실패했습니다.')
      }

      // 토큰 저장
      localStorage.setItem(TOKEN_STORAGE_KEY, response.data.accessToken)

      // 사용자 정보 저장
      localStorage.setItem(
        USER_INFO_STORAGE_KEY,
        JSON.stringify({
          uuid: response.data.userUuid,
          nickname: response.data.nickname,
          name: response.data.name,
        }),
      )

      // 세션 스토리지 정리
      sessionStorage.removeItem('oauth_state')

      setAuthState({ isLoading: false, error: null })
    } catch (error) {
      setAuthState({
        isLoading: false,
        error:
          error instanceof Error
            ? error.message
            : '인증 처리 중 오류가 발생했습니다.',
      })
      // 세션 스토리지 정리
      sessionStorage.removeItem('oauth_state')
    }
  }

  return {
    ...authState,
    handleGitHubLogin,
    handleCallback,
  }
}
