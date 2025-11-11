import React, { useState } from 'react'
import { Eye, EyeOff } from 'lucide-react'
import { Button, Input, Checkbox, Divider, Typography } from '@components/common'
import { GitHubLoginButton } from './GitHubLoginButton'
import { useAuthStore } from '@stores/authStore'
import { getEmailError, getPasswordError } from '@utils/validation'
import { cn } from '@utils/cn'

/**
 * LoginForm Component Props
 */
export interface LoginFormProps {
  /**
   * Success callback after login
   */
  onSuccess?: () => void

  /**
   * Additional CSS classes
   */
  className?: string
}

/**
 * LoginForm Component
 * Login form with email/password and GitHub OAuth
 */
export const LoginForm: React.FC<LoginFormProps> = ({
  onSuccess,
  className,
}) => {
  const { login, isLoading } = useAuthStore()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [rememberMe, setRememberMe] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [errors, setErrors] = useState<{
    email?: string
    password?: string
    form?: string
  }>({})

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    // Validate fields
    const emailError = getEmailError(email)
    const passwordError = getPasswordError(password)

    if (emailError || passwordError) {
      setErrors({
        email: emailError || undefined,
        password: passwordError || undefined,
      })
      return
    }

    // Clear previous errors
    setErrors({})

    try {
      await login(email, password)
      onSuccess?.()
    } catch (error) {
      setErrors({
        form:
          error instanceof Error
            ? error.message
            : '로그인에 실패했습니다. 다시 시도해주세요.',
      })
    }
  }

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

      {/* Email Input */}
      <Input
        type="email"
        label="이메일"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        error={errors.email}
        placeholder="example@ssafy.com"
        required
      />

      {/* Password Input */}
      <div className="relative">
        <Input
          type={showPassword ? 'text' : 'password'}
          label="비밀번호"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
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
      </div>

      {/* Remember Me & Forgot Password */}
      <div className="flex items-center justify-between">
        <Checkbox
          label="로그인 상태 유지"
          checked={rememberMe}
          onChange={(e) => setRememberMe(e.target.checked)}
        />
        <button
          type="button"
          className="text-sm text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300"
        >
          비밀번호 찾기
        </button>
      </div>

      {/* Submit Button */}
      <Button
        type="submit"
        variant="primary"
        size="lg"
        className="w-full"
        disabled={isLoading}
        isLoading={isLoading}
      >
        로그인
      </Button>

      {/* Divider */}
      <Divider label="또는" />

      {/* GitHub Login */}
      <GitHubLoginButton />

      {/* Demo Credentials Hint */}
      <div className="mt-4 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
        <Typography variant="bodySmall" color="muted" className="text-center">
          데모 계정: test@ssarchive.com / password123
        </Typography>
      </div>
    </form>
  )
}

export default LoginForm
