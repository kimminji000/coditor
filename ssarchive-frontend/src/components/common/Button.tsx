import React from 'react'
import { cn } from '@utils/cn'
import { Spinner } from './Spinner'

/**
 * Button Component Props
 * 
 * @example
 * ```tsx
 * <Button variant="primary" size="md" onClick={handleClick}>
 *   Save Changes
 * </Button>
 * 
 * <Button variant="outline" leftIcon={<PlusIcon />}>
 *   Add Project
 * </Button>
 * 
 * <Button variant="danger" isLoading={loading}>
 *   Delete
 * </Button>
 * ```
 */
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /**
   * Visual style variant
   */
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger'
  
  /**
   * Button size
   */
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl'
  
  /**
   * Make button full width
   */
  fullWidth?: boolean
  
  /**
   * Show loading spinner and disable button
   */
  isLoading?: boolean
  
  /**
   * Icon to display on the left side
   */
  leftIcon?: React.ReactNode
  
  /**
   * Icon to display on the right side
   */
  rightIcon?: React.ReactNode
  
  /**
   * Button content
   */
  children: React.ReactNode
  
  /**
   * Additional CSS classes
   */
  className?: string
}

/**
 * Base button styles
 */
const baseStyles = cn(
  'inline-flex items-center justify-center gap-2',
  'rounded-lg font-medium',
  'transition-all duration-200',
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2',
  'disabled:pointer-events-none disabled:opacity-50',
  'active:scale-[0.98]'
)

/**
 * Variant style mappings
 */
const variantStyles: Record<NonNullable<ButtonProps['variant']>, string> = {
  primary: cn(
    'bg-blue-600 text-white shadow-sm',
    'hover:bg-blue-700 hover:shadow-md active:bg-blue-800',
    'focus-visible:ring-blue-500',
    'dark:bg-blue-500 dark:hover:bg-blue-600'
  ),
  secondary: cn(
    'bg-secondary-600 text-white',
    'hover:bg-secondary-700 active:bg-secondary-800',
    'focus-visible:ring-secondary-500',
    'dark:bg-secondary-500 dark:hover:bg-secondary-600'
  ),
  outline: cn(
    'border-2 border-gray-300 bg-transparent',
    'text-gray-700 dark:text-gray-300',
    'hover:bg-gray-100 dark:hover:bg-gray-800',
    'hover:border-gray-400 dark:hover:border-gray-500',
    'focus-visible:ring-primary-500',
    'dark:border-gray-600'
  ),
  ghost: cn(
    'bg-transparent text-gray-700 dark:text-gray-300',
    'hover:bg-gray-100 dark:hover:bg-gray-800',
    'active:bg-gray-200 dark:active:bg-gray-700',
    'focus-visible:ring-gray-500'
  ),
  danger: cn(
    'bg-error-600 text-white',
    'hover:bg-error-700 active:bg-error-800',
    'focus-visible:ring-error-500',
    'dark:bg-error-500 dark:hover:bg-error-600'
  ),
}

/**
 * Size style mappings
 */
const sizeStyles: Record<NonNullable<ButtonProps['size']>, string> = {
  xs: 'px-2.5 py-1.5 text-xs',
  sm: 'px-3 py-2 text-sm',
  md: 'px-4 py-2.5 text-base',
  lg: 'px-5 py-3 text-lg',
  xl: 'px-6 py-3.5 text-xl',
}

/**
 * Icon size mappings
 */
const iconSizes: Record<NonNullable<ButtonProps['size']>, string> = {
  xs: 'h-3 w-3',
  sm: 'h-4 w-4',
  md: 'h-5 w-5',
  lg: 'h-6 w-6',
  xl: 'h-7 w-7',
}

/**
 * Button component with multiple variants and states
 */
export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'primary',
      size = 'md',
      fullWidth = false,
      isLoading = false,
      leftIcon,
      rightIcon,
      children,
      className,
      disabled,
      ...props
    },
    ref
  ) => {
    const isDisabled = disabled || isLoading

    return (
      <button
        ref={ref}
        className={cn(
          baseStyles,
          variantStyles[variant],
          sizeStyles[size],
          fullWidth && 'w-full',
          className
        )}
        disabled={isDisabled}
        {...props}
      >
        {isLoading ? (
          <Spinner
            size={size === 'xs' || size === 'sm' ? 'sm' : 'md'}
            color={variant === 'outline' || variant === 'ghost' ? 'gray' : 'white'}
          />
        ) : leftIcon ? (
          <span className={cn('flex-shrink-0', iconSizes[size])}>{leftIcon}</span>
        ) : null}
        
        <span>{children}</span>
        
        {!isLoading && rightIcon && (
          <span className={cn('flex-shrink-0', iconSizes[size])}>{rightIcon}</span>
        )}
      </button>
    )
  }
)

Button.displayName = 'Button'

export default Button
