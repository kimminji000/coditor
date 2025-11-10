import React, { useState, useEffect } from 'react'
import { Eye, EyeOff } from 'lucide-react'
import { Button, Input, Checkbox, Divider, Typography } from '@components/common'
import { GitHubLoginButton } from './GitHubLoginButton'
import { PasswordStrengthIndicator } from './PasswordStrengthIndicator'
import {
  getEmailError,
  getPasswordError,
  getPasswordConfirmError,
  getNameError,
  checkEmailAvailability,
} from '@utils/validation'
import { cn } from '@utils/cn'

/**
 * SignupForm Component Props
 */
export interface SignupFormProps {
  /**
   * Success callback after signup
   */
  onSuccess?: () => void

  /**
   * Additional CSS classes
   */
  className?: string
}

/**
 * SignupForm Component
 * Signup form with validation and password strength indicator
 */
export const SignupForm: React.FC<SignupFormProps> = ({
  onSuccess,
  className,
}) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    passwordConfirm: '',
    agreeToTerms: false,
    agreeToPrivacy: false,
  })
  const [showPassword, setShowPassword] = useState(false)
  const [showPasswordConfirm, setShowPasswordConfirm] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [isCheckingEmail, setIsCheckingEmail] = useState(false)
  const [errors, setErrors] = useState<{
    name?: string
    email?: string
    password?: string
    passwordConfirm?: string
    terms?: string
    form?: string
  }>({})

  // Debounced email availability check
  useEffect(() => {
    if (!formData.email || getEmailError(formData.email)) {
      return
    }

    const timer = setTimeout(async () => {
      setIsCheckingEmail(true)
      try {
        const isAvailable = await checkEmailAvailability(formData.email)
        if (!isAvailable) {
          setErrors((prev) => ({
            ...prev,
            email: '이미 사용 중인 이메일입니다',
          }))
        } else {
          setErrors((prev) => ({ ...prev, email: undefined }))
        }
      } catch (error) {
        console.error('Email check failed:', error)
      } finally {
        setIsCheckingEmail(false)
      }
    }, 800)

    return () => clearTimeout(timer)
  }, [formData.email])

  const handleChange = (field: keyof typeof formData, value: string | boolean) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    // Clear field error on change
    setErrors((prev) => ({ ...prev, [field]: undefined, form: undefined }))
  }

  const validateForm = (): boolean => {
    const newErrors: typeof errors = {}

    const nameError = getNameError(formData.name)
    const emailError = getEmailError(formData.email)
    const passwordError = getPasswordError(formData.password)
    const passwordConfirmError = getPasswordConfirmError(
      formData.password,
      formData.passwordConfirm
    )

    if (nameError) newErrors.name = nameError
    if (emailError) newErrors.email = emailError
    if (passwordError) newErrors.password = passwordError
    if (passwordConfirmError) newErrors.passwordConfirm = passwordConfirmError

    if (!formData.agreeToTerms || !formData.agreeToPrivacy) {
      newErrors.terms = '이용약관과 개인정보 처리방침에 동의해주세요'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) {
      return
    }

    setIsLoading(true)

    try {
      // Mock API call
      await new Promise((resolve) => setTimeout(resolve, 1500))

      console.log('Signup data:', {
        name: formData.name,
        email: formData.email,
        password: formData.password,
      })

      onSuccess?.()
    } catch (error) {
      setErrors({
        form:
          error instanceof Error
            ? error.message
            : '회원가입에 실패했습니다. 다시 시도해주세요.',
      })
    } finally {
      setIsLoading(false)
    }
  }

  const isFormValid =
    formData.name &&
    formData.email &&
    formData.password &&
    formData.passwordConfirm &&
    formData.agreeToTerms &&
    formData.agreeToPrivacy &&
    !errors.name &&
    !errors.email &&
    !errors.password &&
    !errors.passwordConfirm

  return (
    <form onSubmit={handleSubmit} className={cn('space-y-6', className)}>
      {/* Form Error */}
      {errors.form && (
        <div className="p-4 bg-error-50 dark:bg-error-900/20 border border-error-200 dark:border-error-800 rounded-lg">
          <Typography variant="bodySmall" className="text-error-600 dark:text-error-400">
            {errors.form}
          </Typography>
        </div>
      )}

      {/* Name Input */}
      <Input
        type="text"
        label="이름"
        value={formData.name}
        onChange={(e) => handleChange('name', e.target.value)}
        error={errors.name}
        placeholder="홍길동"
        required
      />

      {/* Email Input */}
      <Input
        type="email"
        label="이메일"
        value={formData.email}
        onChange={(e) => handleChange('email', e.target.value)}
        error={errors.email}
        helperText={isCheckingEmail ? '이메일 확인 중...' : undefined}
        placeholder="example@ssafy.com"
        required
      />

      {/* Password Input */}
      <div className="space-y-2">
        <Input
          type={showPassword ? 'text' : 'password'}
          label="비밀번호"
          value={formData.password}
          onChange={(e) => handleChange('password', e.target.value)}
          error={errors.password}
          placeholder="비밀번호를 입력하세요"
          required
          rightIcon={
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded transition-colors"
              aria-label={showPassword ? '비밀번호 숨기기' : '비밀번호 보기'}
            >
              {showPassword ? (
                <EyeOff className="w-5 h-5 text-gray-500" />
              ) : (
                <Eye className="w-5 h-5 text-gray-500" />
              )}
            </button>
          }
        />
        <PasswordStrengthIndicator
          password={formData.password}
          show={formData.password.length > 0}
        />
      </div>

      {/* Password Confirm Input */}
      <Input
        type={showPasswordConfirm ? 'text' : 'password'}
        label="비밀번호 확인"
        value={formData.passwordConfirm}
        onChange={(e) => handleChange('passwordConfirm', e.target.value)}
        error={errors.passwordConfirm}
        placeholder="비밀번호를 다시 입력하세요"
        required
        rightIcon={
          <button
            type="button"
            onClick={() => setShowPasswordConfirm(!showPasswordConfirm)}
            className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded transition-colors"
            aria-label={showPasswordConfirm ? '비밀번호 숨기기' : '비밀번호 보기'}
          >
            {showPasswordConfirm ? (
              <EyeOff className="w-5 h-5 text-gray-500" />
            ) : (
              <Eye className="w-5 h-5 text-gray-500" />
            )}
          </button>
        }
      />

      {/* Terms Agreement */}
      <div className="space-y-3">
        <Checkbox
          label={
            <span>
              <button
                type="button"
                className="text-primary-600 hover:underline dark:text-primary-400"
              >
                이용약관
              </button>
              에 동의합니다
            </span>
          }
          checked={formData.agreeToTerms}
          onChange={(e) => handleChange('agreeToTerms', e.target.checked)}
        />
        <Checkbox
          label={
            <span>
              <button
                type="button"
                className="text-primary-600 hover:underline dark:text-primary-400"
              >
                개인정보 처리방침
              </button>
              에 동의합니다
            </span>
          }
          checked={formData.agreeToPrivacy}
          onChange={(e) => handleChange('agreeToPrivacy', e.target.checked)}
        />
        {errors.terms && (
          <Typography variant="bodySmall" className="text-error-600 dark:text-error-400">
            {errors.terms}
          </Typography>
        )}
      </div>

      {/* Submit Button */}
      <Button
        type="submit"
        variant="primary"
        size="lg"
        className="w-full"
        disabled={!isFormValid || isLoading}
        isLoading={isLoading}
      >
        회원가입
      </Button>

      {/* Divider */}
      <Divider label="또는" />

      {/* GitHub Signup */}
      <GitHubLoginButton />
    </form>
  )
}

export default SignupForm
