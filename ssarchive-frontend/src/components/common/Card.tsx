import React from 'react'
import { cn } from '@utils/cn'

/**
 * Card Component Props
 * 
 * @example
 * ```tsx
 * <Card variant="elevated" padding="md">
 *   <h3>Card Title</h3>
 *   <p>Card content goes here</p>
 * </Card>
 * 
 * <Card variant="interactive" onClick={handleClick}>
 *   Clickable card
 * </Card>
 * ```
 */
export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  /**
   * Card content
   */
  children: React.ReactNode
  
  /**
   * Visual style variant
   */
  variant?: 'default' | 'bordered' | 'elevated' | 'interactive'
  
  /**
   * Internal padding size
   */
  padding?: 'none' | 'sm' | 'md' | 'lg'
  
  /**
   * Additional CSS classes
   */
  className?: string
  
  /**
   * Click handler (makes card interactive if variant is not already interactive)
   */
  onClick?: () => void
}

/**
 * Base card styles
 */
const baseStyles = cn(
  'rounded-xl',
  'bg-white dark:bg-gray-800',
  'transition-all duration-200'
)

/**
 * Variant style mappings
 */
const variantStyles: Record<NonNullable<CardProps['variant']>, string> = {
  default: cn(
    'border border-gray-200 dark:border-gray-700'
  ),
  bordered: cn(
    'border-2 border-gray-300 dark:border-gray-600'
  ),
  elevated: cn(
    'shadow-lg border border-gray-100 dark:border-gray-700'
  ),
  interactive: cn(
    'border border-gray-200 dark:border-gray-700',
    'shadow-sm hover:shadow-lg',
    'hover:-translate-y-1',
    'cursor-pointer',
    'active:translate-y-0 active:shadow-md'
  ),
}

/**
 * Padding size mappings
 */
const paddingStyles: Record<NonNullable<CardProps['padding']>, string> = {
  none: 'p-0',
  sm: 'p-4',
  md: 'p-6',
  lg: 'p-8',
}

/**
 * Card component for containing content with consistent styling
 */
export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  (
    {
      children,
      variant = 'default',
      padding = 'md',
      className,
      onClick,
      ...props
    },
    ref
  ) => {
    const isClickable = onClick !== undefined
    const effectiveVariant = isClickable && variant === 'default' ? 'interactive' : variant

    return (
      <div
        ref={ref}
        className={cn(
          baseStyles,
          variantStyles[effectiveVariant],
          paddingStyles[padding],
          isClickable && 'cursor-pointer',
          className
        )}
        onClick={onClick}
        role={isClickable ? 'button' : undefined}
        tabIndex={isClickable ? 0 : undefined}
        onKeyDown={
          isClickable
            ? (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  onClick()
                }
              }
            : undefined
        }
        {...props}
      >
        {children}
      </div>
    )
  }
)

Card.displayName = 'Card'

export default Card
