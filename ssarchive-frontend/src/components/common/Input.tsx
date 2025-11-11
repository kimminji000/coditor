import React, { useId } from 'react'
import { cn } from '@utils/cn'

/**
 * Input Component Props
 * 
 * @example
 * ```tsx
 * <Input 
 *   label="Email"
 *   type="email"
 *   placeholder="Enter your email"
 *   helperText="We'll never share your email"
 * />
 * 
 * <Input
 *   label="Search"
 *   leftIcon={<SearchIcon />}
 *   error="Please enter a valid search term"
 * />
 * ```
 */
export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  /**
   * Input label
   */
  label?: string
  
  /**
   * Error message to display
   */
  error?: string
  
  /**
   * Helper text to display below input
   */
  helperText?: string
  
  /**
   * Icon to display on the left side
   */
  leftIcon?: React.ReactNode
  
  /**
   * Icon to display on the right side
   */
  rightIcon?: React.ReactNode
  
  /**
   * Make input full width
   */
  fullWidth?: boolean
  
  /**
   * Additional CSS classes for the input element
   */
  className?: string
  
  /**
   * Additional CSS classes for the wrapper div
   */
  wrapperClassName?: string
}

/**
 * Base input styles
 */
const baseInputStyles = cn(
  'w-full rounded-lg border bg-white dark:bg-gray-800',
  'px-3 py-2 text-base',
  'text-gray-900 dark:text-gray-100',
  'placeholder:text-gray-400 dark:placeholder:text-gray-500',
  'transition-colors duration-200',
  'focus:outline-none focus:ring-2 focus:ring-offset-0',
  'disabled:cursor-not-allowed disabled:opacity-50 disabled:bg-gray-50 dark:disabled:bg-gray-900'
)

/**
 * Input state styles
 */
const stateStyles = {
  default: cn(
    'border-gray-300 dark:border-gray-600',
    'focus:border-primary-500 focus:ring-primary-500',
    'dark:focus:border-primary-400 dark:focus:ring-primary-400'
  ),
  error: cn(
    'border-error-500 dark:border-error-400',
    'focus:border-error-500 focus:ring-error-500',
    'dark:focus:border-error-400 dark:focus:ring-error-400'
  ),
}

/**
 * Input component for text input fields
 */
export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      label,
      error,
      helperText,
      leftIcon,
      rightIcon,
      fullWidth = false,
      className,
      wrapperClassName,
      disabled,
      id: providedId,
      ...props
    },
    ref
  ) => {
    const generatedId = useId()
    const id = providedId || generatedId
    const hasError = Boolean(error)

    return (
      <div className={cn(fullWidth ? 'w-full' : 'w-auto', wrapperClassName)}>
        {label && (
          <label
            htmlFor={id}
            className={cn(
              'mb-1.5 block text-sm font-medium',
              hasError
                ? 'text-error-600 dark:text-error-400'
                : 'text-gray-700 dark:text-gray-300',
              disabled && 'opacity-50'
            )}
          >
            {label}
          </label>
        )}

        <div className="relative">
          {leftIcon && (
            <div className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2">
              <span
                className={cn(
                  'flex h-5 w-5 items-center justify-center',
                  hasError
                    ? 'text-error-500 dark:text-error-400'
                    : 'text-gray-400 dark:text-gray-500'
                )}
              >
                {leftIcon}
              </span>
            </div>
          )}

          <input
            ref={ref}
            id={id}
            className={cn(
              baseInputStyles,
              hasError ? stateStyles.error : stateStyles.default,
              leftIcon && 'pl-10',
              rightIcon && 'pr-10',
              className
            )}
            disabled={disabled}
            aria-invalid={hasError}
            aria-describedby={
              error ? `${id}-error` : helperText ? `${id}-helper` : undefined
            }
            {...props}
          />

          {rightIcon && (
            <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2">
              <span
                className={cn(
                  'flex h-5 w-5 items-center justify-center',
                  hasError
                    ? 'text-error-500 dark:text-error-400'
                    : 'text-gray-400 dark:text-gray-500'
                )}
              >
                {rightIcon}
              </span>
            </div>
          )}
        </div>

        {error && (
          <p
            id={`${id}-error`}
            className="mt-1.5 text-sm text-error-600 dark:text-error-400"
            role="alert"
          >
            {error}
          </p>
        )}

        {!error && helperText && (
          <p
            id={`${id}-helper`}
            className="mt-1.5 text-sm text-gray-500 dark:text-gray-400"
          >
            {helperText}
          </p>
        )}
      </div>
    )
  }
)

Input.displayName = 'Input'

export default Input
