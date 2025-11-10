import React from 'react'
import { motion } from 'framer-motion'
import { Typography } from '@components/common'
import { cn } from '@utils/cn'
import type { PasswordStrength } from '../../types/auth'
import {
  getPasswordStrengthColor,
  getPasswordStrengthLabel,
  getPasswordStrengthPercentage,
} from '@utils/validation'

/**
 * PasswordStrengthIndicator Component Props
 */
export interface PasswordStrengthIndicatorProps {
  /**
   * Password string to evaluate
   */
  password: string

  /**
   * Whether to show the indicator
   */
  show?: boolean

  /**
   * Additional CSS classes
   */
  className?: string
}

/**
 * PasswordStrengthIndicator Component
 * Visual indicator for password strength
 */
export const PasswordStrengthIndicator: React.FC<
  PasswordStrengthIndicatorProps
> = ({ password, show = true, className }) => {
  if (!show || !password) {
    return null
  }

  const strength: PasswordStrength = React.useMemo(() => {
    if (!password || password.length < 8) return 'weak'

    let score = 0
    if (password.length >= 8) score++
    if (/\d/.test(password)) score++
    if (/[a-zA-Z]/.test(password)) score++
    if (/[!@#$%^&*(),.?":{}|<>]/.test(password)) score++

    if (score >= 4) return 'strong'
    if (score >= 2) return 'medium'
    return 'weak'
  }, [password])

  const percentage = getPasswordStrengthPercentage(strength)
  const colorClass = getPasswordStrengthColor(strength)
  const label = getPasswordStrengthLabel(strength)

  return (
    <div className={cn('space-y-2', className)}>
      {/* Progress Bar */}
      <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
        <motion.div
          className={cn('h-full rounded-full', colorClass)}
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.3 }}
        />
      </div>

      {/* Label and Requirements */}
      <div className="flex items-center justify-between">
        <Typography
          variant="bodySmall"
          className={cn(
            'font-medium',
            strength === 'weak' && 'text-error-600 dark:text-error-400',
            strength === 'medium' && 'text-warning-600 dark:text-warning-400',
            strength === 'strong' && 'text-success-600 dark:text-success-400'
          )}
        >
          비밀번호 강도: {label}
        </Typography>
      </div>

      {/* Requirements Checklist */}
      <div className="space-y-1">
        <PasswordRequirement
          met={password.length >= 8}
          label="8자 이상"
        />
        <PasswordRequirement
          met={/[a-zA-Z]/.test(password)}
          label="영문 포함"
        />
        <PasswordRequirement
          met={/\d/.test(password)}
          label="숫자 포함"
        />
        <PasswordRequirement
          met={/[!@#$%^&*(),.?":{}|<>]/.test(password)}
          label="특수문자 포함"
        />
      </div>
    </div>
  )
}

/**
 * Password Requirement Component
 */
interface PasswordRequirementProps {
  met: boolean
  label: string
}

const PasswordRequirement: React.FC<PasswordRequirementProps> = ({
  met,
  label,
}) => {
  return (
    <div className="flex items-center gap-2">
      <div
        className={cn(
          'w-4 h-4 rounded-full flex items-center justify-center',
          met
            ? 'bg-success-500 text-white'
            : 'bg-gray-300 dark:bg-gray-600 text-gray-500'
        )}
      >
        {met && (
          <svg
            className="w-3 h-3"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 13l4 4L19 7"
            />
          </svg>
        )}
      </div>
      <Typography
        variant="bodySmall"
        className={cn(
          met
            ? 'text-success-600 dark:text-success-400'
            : 'text-gray-500 dark:text-gray-400'
        )}
      >
        {label}
      </Typography>
    </div>
  )
}

export default PasswordStrengthIndicator
