import React from 'react'
import { cn } from '@utils/cn'

/**
 * Badge Component Props
 * 
 * @example
 * ```tsx
 * <Badge>Default</Badge>
 * 
 * <Badge variant="success">Completed</Badge>
 * 
 * <Badge variant="warning" dot>
 *   In Progress
 * </Badge>
 * 
 * <Badge variant="error" size="sm">
 *   Failed
 * </Badge>
 * ```
 */
export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  /**
   * Badge content
   */
  children: React.ReactNode
  
  /**
   * Visual style variant
   */
  variant?: 'default' | 'success' | 'warning' | 'error' | 'info' | 'primary' | 'secondary'
  
  /**
   * Size variant
   */
  size?: 'sm' | 'md' | 'lg'
  
  /**
   * Show a dot indicator on the left
   */
  dot?: boolean
  
  /**
   * Additional CSS classes
   */
  className?: string
}

/**
 * Base badge styles
 */
const baseStyles = cn(
  'inline-flex items-center gap-1.5',
  'rounded-full font-medium',
  'transition-colors duration-200'
)

/**
 * Variant style mappings
 */
const variantStyles: Record<NonNullable<BadgeProps['variant']>, string> = {
  default: cn(
    'bg-gray-100 text-gray-700',
    'dark:bg-gray-700 dark:text-gray-300'
  ),
  primary: cn(
    'bg-primary-100 text-primary-700',
    'dark:bg-primary-900/30 dark:text-primary-400'
  ),
  secondary: cn(
    'bg-secondary-100 text-secondary-700',
    'dark:bg-secondary-900/30 dark:text-secondary-400'
  ),
  success: cn(
    'bg-success-100 text-success-700',
    'dark:bg-success-900/30 dark:text-success-400'
  ),
  warning: cn(
    'bg-warning-100 text-warning-700',
    'dark:bg-warning-900/30 dark:text-warning-400'
  ),
  error: cn(
    'bg-error-100 text-error-700',
    'dark:bg-error-900/30 dark:text-error-400'
  ),
  info: cn(
    'bg-blue-100 text-blue-700',
    'dark:bg-blue-900/30 dark:text-blue-400'
  ),
}

/**
 * Size style mappings
 */
const sizeStyles: Record<NonNullable<BadgeProps['size']>, string> = {
  sm: 'px-2 py-0.5 text-xs',
  md: 'px-2.5 py-1 text-sm',
  lg: 'px-3 py-1.5 text-base',
}

/**
 * Dot size mappings
 */
const dotSizes: Record<NonNullable<BadgeProps['size']>, string> = {
  sm: 'h-1.5 w-1.5',
  md: 'h-2 w-2',
  lg: 'h-2.5 w-2.5',
}

/**
 * Dot color mappings
 */
const dotColors: Record<NonNullable<BadgeProps['variant']>, string> = {
  default: 'bg-gray-500 dark:bg-gray-400',
  primary: 'bg-primary-600 dark:bg-primary-400',
  secondary: 'bg-secondary-600 dark:bg-secondary-400',
  success: 'bg-success-600 dark:bg-success-400',
  warning: 'bg-warning-600 dark:bg-warning-400',
  error: 'bg-error-600 dark:bg-error-400',
  info: 'bg-blue-600 dark:bg-blue-400',
}

/**
 * Badge component for labels, status indicators, and tags
 */
export const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  (
    {
      children,
      variant = 'default',
      size = 'md',
      dot = false,
      className,
      ...props
    },
    ref
  ) => {
    return (
      <span
        ref={ref}
        className={cn(
          baseStyles,
          variantStyles[variant],
          sizeStyles[size],
          className
        )}
        {...props}
      >
        {dot && (
          <span
            className={cn(
              'rounded-full',
              dotSizes[size],
              dotColors[variant]
            )}
            aria-hidden="true"
          />
        )}
        {children}
      </span>
    )
  }
)

Badge.displayName = 'Badge'

export default Badge
