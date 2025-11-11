import React from 'react'
import { motion } from 'framer-motion'
import { Typography } from '@components/common'
import { cn } from '@utils/cn'

/**
 * AuthTabs Component Props
 */
export interface AuthTabsProps {
  /**
   * Active tab
   */
  activeTab: 'login' | 'signup'

  /**
   * Tab change handler
   */
  onTabChange: (tab: 'login' | 'signup') => void

  /**
   * Additional CSS classes
   */
  className?: string
}

/**
 * AuthTabs Component
 * Tab navigation for login/signup
 */
export const AuthTabs: React.FC<AuthTabsProps> = ({
  activeTab,
  onTabChange,
  className,
}) => {
  return (
    <div className={cn('relative', className)}>
      {/* Tab Buttons */}
      <div className="flex gap-8 border-b border-gray-200 dark:border-gray-700">
        <button
          onClick={() => onTabChange('login')}
          className={cn(
            'relative pb-4 px-2 transition-colors',
            'focus:outline-none',
            activeTab === 'login'
              ? 'text-primary-600 dark:text-primary-400'
              : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
          )}
        >
          <Typography
            variant="h5"
            className={cn(
              activeTab === 'login'
                ? 'text-primary-600 dark:text-primary-400'
                : 'text-gray-500 dark:text-gray-400'
            )}
          >
            로그인
          </Typography>
        </button>

        <button
          onClick={() => onTabChange('signup')}
          className={cn(
            'relative pb-4 px-2 transition-colors',
            'focus:outline-none',
            activeTab === 'signup'
              ? 'text-primary-600 dark:text-primary-400'
              : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
          )}
        >
          <Typography
            variant="h5"
            className={cn(
              activeTab === 'signup'
                ? 'text-primary-600 dark:text-primary-400'
                : 'text-gray-500 dark:text-gray-400'
            )}
          >
            회원가입
          </Typography>
        </button>
      </div>

      {/* Animated Underline */}
      <motion.div
        className="absolute bottom-0 h-0.5 bg-primary-600 dark:bg-primary-400"
        initial={false}
        animate={{
          x: activeTab === 'login' ? 0 : 120,
          width: activeTab === 'login' ? 80 : 96,
        }}
        transition={{
          type: 'spring',
          stiffness: 300,
          damping: 30,
        }}
      />
    </div>
  )
}

export default AuthTabs
