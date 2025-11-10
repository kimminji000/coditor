import React from 'react'
import { motion } from 'framer-motion'
import { Home, MessageSquare, TrendingUp, MoreHorizontal } from 'lucide-react'
import { Typography } from '@components/common'
import { cn } from '@utils/cn'

/**
 * Navigation item
 */
interface NavItem {
  id: string
  label: string
  icon: React.ReactNode
  path: string
}

/**
 * MobileBottomNav Component Props
 */
export interface MobileBottomNavProps {
  /**
   * Active item ID
   */
  activeItem?: string

  /**
   * Item change handler
   */
  onItemChange?: (itemId: string) => void

  /**
   * Additional CSS classes
   */
  className?: string
}

/**
 * Navigation items configuration
 */
const navItems: NavItem[] = [
  {
    id: 'home',
    label: '홈',
    icon: <Home className="w-6 h-6" />,
    path: '/dashboard',
  },
  {
    id: 'chat',
    label: '채팅',
    icon: <MessageSquare className="w-6 h-6" />,
    path: '/dashboard/chat',
  },
  {
    id: 'reports',
    label: '리포트',
    icon: <TrendingUp className="w-6 h-6" />,
    path: '/dashboard/reports',
  },
  {
    id: 'more',
    label: '더보기',
    icon: <MoreHorizontal className="w-6 h-6" />,
    path: '/dashboard/more',
  },
]

/**
 * MobileBottomNav Component
 * Bottom navigation bar for mobile devices
 */
export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  activeItem = 'home',
  onItemChange,
  className,
}) => {
  const handleItemClick = (itemId: string) => {
    onItemChange?.(itemId)
  }

  return (
    <nav
      className={cn(
        'md:hidden',
        'fixed bottom-0 left-0 right-0 z-50',
        'h-16 pb-safe',
        'bg-white/90 dark:bg-gray-900/90 backdrop-blur-lg',
        'border-t border-gray-200 dark:border-gray-800',
        'shadow-lg',
        className
      )}
      style={{
        // iOS safe area bottom padding
        paddingBottom: 'calc(env(safe-area-inset-bottom) + 0.5rem)',
      }}
    >
      <div className="h-full flex items-center justify-around px-2">
        {navItems.map((item) => {
          const isActive = item.id === activeItem

          return (
            <button
              key={item.id}
              onClick={() => handleItemClick(item.id)}
              className={cn(
                'flex flex-col items-center justify-center gap-1',
                'flex-1 h-full max-w-[80px]',
                'transition-all duration-200',
                'focus:outline-none',
                isActive && 'scale-110'
              )}
            >
              {/* Icon */}
              <div
                className={cn(
                  'transition-colors',
                  isActive
                    ? 'text-primary-600 dark:text-primary-400'
                    : 'text-gray-500 dark:text-gray-400'
                )}
              >
                {item.icon}
              </div>

              {/* Label */}
              <Typography
                variant="bodySmall"
                className={cn(
                  'text-xs transition-all',
                  isActive
                    ? 'text-primary-600 dark:text-primary-400 font-semibold'
                    : 'text-gray-500 dark:text-gray-400 font-normal'
                )}
              >
                {item.label}
              </Typography>

              {/* Active Indicator */}
              {isActive && (
                <motion.div
                  layoutId="mobileNavIndicator"
                  className="absolute top-0 left-1/2 -translate-x-1/2 w-12 h-1 bg-primary-600 dark:bg-primary-400 rounded-full"
                  transition={{
                    type: 'spring',
                    stiffness: 380,
                    damping: 30,
                  }}
                />
              )}
            </button>
          )
        })}
      </div>
    </nav>
  )
}

export default MobileBottomNav
