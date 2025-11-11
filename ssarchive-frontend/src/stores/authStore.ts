import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { User, AuthResponse } from '../types/auth'

/**
 * Authentication Store State Interface
 */
interface AuthState {
  /**
   * Current authenticated user
   */
  user: User | null

  /**
   * Authentication token
   */
  token: string | null

  /**
   * Whether user is authenticated
   */
  isAuthenticated: boolean

  /**
   * Loading state for auth operations
   */
  isLoading: boolean

  /**
   * Login with email and password
   */
  login: (email: string, password: string) => Promise<void>

  /**
   * Login with GitHub OAuth code
   */
  loginWithGitHub: (code: string) => Promise<void>

  /**
   * Logout current user
   */
  logout: () => void

  /**
   * Refresh authentication token
   */
  refreshToken: () => Promise<void>

  /**
   * Set user data
   */
  setUser: (user: User) => void

  /**
   * Set loading state
   */
  setLoading: (isLoading: boolean) => void
}

/**
 * Mock API call for login
 * In production, replace with actual API calls
 */
const mockLogin = async (
  email: string,
  password: string
): Promise<AuthResponse> => {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 1000))

  // Mock validation
  if (email === 'test@ssarchive.com' && password === 'password123') {
    return {
      user: {
        id: '1',
        email: 'test@ssarchive.com',
        name: '테스트 사용자',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=test',
      },
      token: 'mock_token_' + Date.now(),
    }
  }

  throw new Error('이메일 또는 비밀번호가 올바르지 않습니다')
}

/**
 * Mock API call for GitHub OAuth
 */
const mockGitHubLogin = async (code: string): Promise<AuthResponse> => {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 1500))

  // Mock GitHub user data
  return {
    user: {
      id: '2',
      email: 'github@ssarchive.com',
      name: 'GitHub User',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=github',
      githubUsername: 'githubuser',
    },
    token: 'mock_github_token_' + code,
  }
}

/**
 * Mock API call for token refresh
 */
const mockRefreshToken = async (token: string): Promise<string> => {
  await new Promise((resolve) => setTimeout(resolve, 500))
  return 'refreshed_' + token
}

/**
 * Authentication Store
 * Manages user authentication state with localStorage persistence
 */
export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      isLoading: false,

      setLoading: (isLoading: boolean) => {
        set({ isLoading })
      },

      setUser: (user: User) => {
        set({ user, isAuthenticated: true })
      },

      login: async (email: string, password: string) => {
        set({ isLoading: true })
        try {
          const response = await mockLogin(email, password)
          set({
            user: response.user,
            token: response.token,
            isAuthenticated: true,
            isLoading: false,
          })
        } catch (error) {
          set({ isLoading: false })
          throw error
        }
      },

      loginWithGitHub: async (code: string) => {
        set({ isLoading: true })
        try {
          const response = await mockGitHubLogin(code)
          set({
            user: response.user,
            token: response.token,
            isAuthenticated: true,
            isLoading: false,
          })
        } catch (error) {
          set({ isLoading: false })
          throw error
        }
      },

      logout: () => {
        set({
          user: null,
          token: null,
          isAuthenticated: false,
        })
        // Redirect to login page
        window.location.href = '/login'
      },

      refreshToken: async () => {
        const { token } = get()
        if (!token) {
          throw new Error('No token to refresh')
        }

        try {
          const newToken = await mockRefreshToken(token)
          set({ token: newToken })
        } catch (error) {
          // If refresh fails, logout
          get().logout()
          throw error
        }
      },
    }),
    {
      name: 'auth_storage',
      partialize: (state) => ({
        user: state.user,
        token: state.token,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
)

export default useAuthStore
