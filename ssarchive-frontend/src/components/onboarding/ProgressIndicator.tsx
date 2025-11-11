import React from 'react'
import { motion } from 'framer-motion'
import { cn } from '@utils/cn'

/**
 * ProgressIndicator Component Props
 */
export interface ProgressIndicatorProps {
  /**
   * Total number of slides
   */
  total: number

  /**
   * Current active slide index (0-based)
   */
  current: number

  /**
   * Callback when a dot is clicked
   */
  onDotClick?: (index: number) => void

  /**
   * Additional CSS classes
   */
  className?: string
}

/**
 * ProgressIndicator component
 * Displays progress dots for onboarding slides
 */
export const ProgressIndicator: React.FC<ProgressIndicatorProps> = ({
  total,
  current,
  onDotClick,
  className,
}) => {
  return (
    <div className={cn('flex items-center justify-center gap-2', className)}>
      {Array.from({ length: total }).map((_, index) => {
        const isActive = index === current
        const isPast = index < current

        return (
          <button
            key={index}
            onClick={() => onDotClick?.(index)}
            className={cn(
              'relative rounded-full transition-all duration-300',
              'focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2',
              isActive ? 'w-8 h-2' : 'w-2 h-2',
              onDotClick && 'cursor-pointer hover:scale-125'
            )}
            aria-label={`Go to slide ${index + 1}`}
            aria-current={isActive ? 'true' : 'false'}
          >
            <motion.div
              className={cn(
                'absolute inset-0 rounded-full',
                isActive && 'bg-primary-600 dark:bg-primary-400',
                isPast && 'bg-primary-400 dark:bg-primary-500',
                !isActive && !isPast && 'bg-gray-300 dark:bg-gray-600'
              )}
              initial={false}
              animate={{
                scale: isActive ? [1, 1.2, 1] : 1,
              }}
              transition={{
                duration: 0.3,
                repeat: isActive ? Infinity : 0,
                repeatDelay: 2,
              }}
            />
          </button>
        )
      })}
    </div>
  )
}

export default ProgressIndicator
