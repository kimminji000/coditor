/**
 * 인증 상태 관리 Store
 *
 * Zustand를 사용한 전역 인증 상태 관리
 * - 로그인/로그아웃
 * - 토큰 저장/복원
 * - 사용자 정보 관리
 */

import { create } from 'zustand'
import { persist } from 'zustand/middleware'

import { TOKEN_STORAGE_KEY, USER_INFO_STORAGE_KEY } from '@/shared/api/config'
import type { UserInfo } from '@/shared/api/types/auth'

interface AuthState {
  // 상태
  isAuthenticated: boolean
  accessToken: string | null
  userInfo: UserInfo | null
  isLoading: boolean

  // 액션
  setAuth: (token: string, userInfo: UserInfo) => void
  updateToken: (token: string) => void
  clearAuth: () => void
  setLoading: (isLoading: boolean) => void
  initialize: () => void
}

/**
 * 인증 상태 Store
 */
export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      // 초기 상태
      isAuthenticated: false,
      accessToken: null,
      userInfo: null,
      isLoading: false,

      // 로그인 성공 시 인증 정보 저장
      setAuth: (token, userInfo) => {
        console.log('[AuthStore] Setting authentication:', {
          tokenLength: token.length,
          userUuid: userInfo.uuid,
          nickname: userInfo.nickname,
        })

        localStorage.setItem(TOKEN_STORAGE_KEY, token)
        localStorage.setItem(USER_INFO_STORAGE_KEY, JSON.stringify(userInfo))

        set({
          isAuthenticated: true,
          accessToken: token,
          userInfo,
        })

        console.log('[AuthStore] ✅ Authentication state updated')
      },

      // 토큰 업데이트 (재발급)
      updateToken: (token) => {
        localStorage.setItem(TOKEN_STORAGE_KEY, token)

        set({
          accessToken: token,
        })
      },

      // 로그아웃 또는 인증 해제
      clearAuth: () => {
        localStorage.removeItem(TOKEN_STORAGE_KEY)
        localStorage.removeItem(USER_INFO_STORAGE_KEY)

        set({
          isAuthenticated: false,
          accessToken: null,
          userInfo: null,
        })
      },

      // 로딩 상태 설정
      setLoading: (isLoading) => {
        set({ isLoading })
      },

      // 초기화 (localStorage에서 복원)
      initialize: () => {
        const token = localStorage.getItem(TOKEN_STORAGE_KEY)
        const userInfoStr = localStorage.getItem(USER_INFO_STORAGE_KEY)

        if (token && userInfoStr) {
          try {
            const userInfo = JSON.parse(userInfoStr) as UserInfo

            set({
              isAuthenticated: true,
              accessToken: token,
              userInfo,
            })
          } catch (error) {
            console.error('Failed to parse user info from storage:', error)
            localStorage.removeItem(TOKEN_STORAGE_KEY)
            localStorage.removeItem(USER_INFO_STORAGE_KEY)
          }
        }
      },
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({
        // persist할 상태만 선택
        isAuthenticated: state.isAuthenticated,
        accessToken: state.accessToken,
        userInfo: state.userInfo,
      }),
    },
  ),
)
