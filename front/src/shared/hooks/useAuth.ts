/**
 * 인증 커스텀 훅
 *
 * 인증 관련 상태와 액션을 제공하는 훅입니다.
 */

import { useCallback, useEffect } from 'react'

import * as authApi from '@/shared/api/authApi'
import type {
  LoginRequest,
  SignupRequest,
  UserInfo,
} from '@/shared/api/types/auth'
import { useAuthStore } from '@/shared/store/authStore'

/**
 * 인증 훅 반환 타입
 */
export interface UseAuthReturn {
  // 상태
  isAuthenticated: boolean
  userInfo: UserInfo | null
  isLoading: boolean

  // 액션
  login: (
    request: LoginRequest,
  ) => Promise<{ success: boolean; error?: string }>
  signup: (
    request: SignupRequest,
  ) => Promise<{ success: boolean; error?: string }>
  logout: () => Promise<void>
  loginWithGitHub: () => void
}

/**
 * 인증 훅
 *
 * @example
 * ```tsx
 * const { isAuthenticated, userInfo, login, logout } = useAuth()
 *
 * const handleLogin = async () => {
 *   const result = await login({ nickname: 'user', password: 'pass' })
 *   if (result.success) {
 *     console.log('로그인 성공')
 *   } else {
 *     console.error(result.error)
 *   }
 * }
 * ```
 */
export const useAuth = (): UseAuthReturn => {
  const {
    isAuthenticated,
    userInfo,
    isLoading,
    setAuth,
    clearAuth,
    setLoading,
    initialize,
  } = useAuthStore()

  // 초기화
  useEffect(() => {
    initialize()
  }, [initialize])

  // 로그인
  const login = useCallback(
    async (request: LoginRequest) => {
      setLoading(true)

      try {
        const response = await authApi.login(request)

        if (response.ok && response.data) {
          const { accessToken, userUuid, name } = response.data

          setAuth(accessToken, {
            uuid: userUuid,
            name,
            nickname: request.nickname,
          })

          return { success: true }
        }

        return {
          success: false,
          error: response.error?.message || '로그인에 실패했습니다',
        }
      } catch (error) {
        return {
          success: false,
          error: '로그인 중 오류가 발생했습니다',
        }
      } finally {
        setLoading(false)
      }
    },
    [setAuth, setLoading],
  )

  // 회원가입
  const signup = useCallback(
    async (request: SignupRequest) => {
      setLoading(true)

      try {
        const response = await authApi.signup(request)

        if (response.ok && response.data) {
          const { accessToken, uuid, name } = response.data

          setAuth(accessToken, {
            uuid,
            name,
            nickname: request.nickname,
          })

          return { success: true }
        }

        return {
          success: false,
          error: response.error?.message || '회원가입에 실패했습니다',
        }
      } catch (error) {
        return {
          success: false,
          error: '회원가입 중 오류가 발생했습니다',
        }
      } finally {
        setLoading(false)
      }
    },
    [setAuth, setLoading],
  )

  // 로그아웃
  const logout = useCallback(async () => {
    setLoading(true)

    try {
      await authApi.logout()
    } catch (error) {
      console.error('로그아웃 API 호출 실패:', error)
    } finally {
      clearAuth()
      setLoading(false)
    }
  }, [clearAuth, setLoading])

  // GitHub 로그인
  const loginWithGitHub = useCallback(() => {
    const githubLoginUrl = authApi.getGitHubLoginUrl()
    window.location.href = githubLoginUrl
  }, [])

  return {
    isAuthenticated,
    userInfo,
    isLoading,
    login,
    signup,
    logout,
    loginWithGitHub,
  }
}
