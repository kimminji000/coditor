import { useState } from 'react'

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

  const handleCallback = (code: string, state: string) => {
    const savedState = sessionStorage.getItem('oauth_state')

    if (state !== savedState) {
      setAuthState({
        isLoading: false,
        error: '보안 검증에 실패했습니다. 다시 시도해주세요.',
      })
      return
    }

    // TODO: Backend integration - Exchange code for token
    // const response = await fetch('/api/auth/github/callback', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify({ code, state }),
    // })
    // const { accessToken, user } = await response.json()
    // Store token and redirect to dashboard

    sessionStorage.removeItem('oauth_state')

    // Temporary: Log code for debugging
    console.log('GitHub OAuth code received:', code)
    console.log('Ready for backend integration')
  }

  return {
    ...authState,
    handleGitHubLogin,
    handleCallback,
  }
}
