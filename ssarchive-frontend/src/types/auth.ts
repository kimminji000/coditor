/**
 * Authentication Types
 * Type definitions for authentication and user data
 */

/**
 * User interface
 */
export interface User {
  /**
   * Unique user ID
   */
  id: string

  /**
   * User email address
   */
  email: string

  /**
   * User display name
   */
  name: string

  /**
   * Optional avatar URL
   */
  avatar?: string

  /**
   * Optional GitHub username
   */
  githubUsername?: string
}

/**
 * Login credentials
 */
export interface LoginCredentials {
  email: string
  password: string
  rememberMe?: boolean
}

/**
 * Signup data
 */
export interface SignupData {
  name: string
  email: string
  password: string
  passwordConfirm: string
  agreeToTerms: boolean
  agreeToPrivacy: boolean
}

/**
 * Password strength levels
 */
export type PasswordStrength = 'weak' | 'medium' | 'strong'

/**
 * Authentication response from API
 */
export interface AuthResponse {
  user: User
  token: string
  refreshToken?: string
}

/**
 * OAuth state for GitHub login
 */
export interface OAuthState {
  redirectUrl?: string
  timestamp: number
}
