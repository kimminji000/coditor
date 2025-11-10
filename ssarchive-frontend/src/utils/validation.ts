/**
 * Validation Utilities
 * Common validation functions for forms
 */

import type { PasswordStrength } from '../types/auth'

/**
 * Email validation regex
 */
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/**
 * Password requirements regex patterns
 */
const PASSWORD_PATTERNS = {
  minLength: /.{8,}/,
  hasNumber: /\d/,
  hasLetter: /[a-zA-Z]/,
  hasSpecial: /[!@#$%^&*(),.?":{}|<>]/,
}

/**
 * Validate email format
 */
export const validateEmail = (email: string): boolean => {
  return EMAIL_REGEX.test(email)
}

/**
 * Get email validation error message
 */
export const getEmailError = (email: string): string | null => {
  if (!email) {
    return '이메일을 입력해주세요'
  }
  if (!validateEmail(email)) {
    return '올바른 이메일 형식이 아닙니다'
  }
  return null
}

/**
 * Validate password strength
 */
export const getPasswordStrength = (password: string): PasswordStrength => {
  if (!password || password.length < 8) {
    return 'weak'
  }

  let strength = 0

  if (PASSWORD_PATTERNS.minLength.test(password)) strength++
  if (PASSWORD_PATTERNS.hasNumber.test(password)) strength++
  if (PASSWORD_PATTERNS.hasLetter.test(password)) strength++
  if (PASSWORD_PATTERNS.hasSpecial.test(password)) strength++

  if (strength >= 4) return 'strong'
  if (strength >= 2) return 'medium'
  return 'weak'
}

/**
 * Get password validation error message
 */
export const getPasswordError = (password: string): string | null => {
  if (!password) {
    return '비밀번호를 입력해주세요'
  }
  if (password.length < 8) {
    return '비밀번호는 8자 이상이어야 합니다'
  }
  return null
}

/**
 * Validate password confirmation
 */
export const getPasswordConfirmError = (
  password: string,
  passwordConfirm: string
): string | null => {
  if (!passwordConfirm) {
    return '비밀번호 확인을 입력해주세요'
  }
  if (password !== passwordConfirm) {
    return '비밀번호가 일치하지 않습니다'
  }
  return null
}

/**
 * Validate name
 */
export const getNameError = (name: string): string | null => {
  if (!name) {
    return '이름을 입력해주세요'
  }
  if (name.length < 2) {
    return '이름은 2자 이상이어야 합니다'
  }
  return null
}

/**
 * Check if email is available (mock for now)
 */
export const checkEmailAvailability = async (
  email: string
): Promise<boolean> => {
  // Mock API call - simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 500))

  // For demo: emails ending with 'taken@' are considered taken
  return !email.includes('taken@')
}

/**
 * Get password strength color
 */
export const getPasswordStrengthColor = (
  strength: PasswordStrength
): string => {
  switch (strength) {
    case 'weak':
      return 'bg-error-500'
    case 'medium':
      return 'bg-warning-500'
    case 'strong':
      return 'bg-success-500'
    default:
      return 'bg-gray-300'
  }
}

/**
 * Get password strength label
 */
export const getPasswordStrengthLabel = (strength: PasswordStrength): string => {
  switch (strength) {
    case 'weak':
      return '약함'
    case 'medium':
      return '보통'
    case 'strong':
      return '강함'
    default:
      return ''
  }
}

/**
 * Get password strength percentage
 */
export const getPasswordStrengthPercentage = (
  strength: PasswordStrength
): number => {
  switch (strength) {
    case 'weak':
      return 33
    case 'medium':
      return 66
    case 'strong':
      return 100
    default:
      return 0
  }
}
