import React, { useEffect, useId, useRef } from 'react'
import { Check, Minus } from 'lucide-react'
import { cn } from '@utils/cn'

/**
 * Checkbox Component Props
 * 
 * @example
 * ```tsx
 * <Checkbox
 *   label="Accept terms and conditions"
 *   checked={accepted}
 *   onChange={(e) => setAccepted(e.target.checked)}
 * />
 * 
 * <Checkbox
 *   label="Select all"
 *   checked={allSelected}
 *   indeterminate={someSelected}
 *   onChange={handleSelectAll}
 * />
 * ```
 */
export interface CheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  /**
   * Checkbox label
   */
  label?: React.ReactNode

  /**
   * Description text below the label
   */
  description?: React.ReactNode
  
  /**
   * Indeterminate state (partially selected)
   */
  indeterminate?: boolean
  
  /**
   * Error message to display
   */
  error?: string
  
  /**
   * Additional CSS classes for the wrapper
   */
  wrapperClassName?: string
}

/**
 * Checkbox component with support for indeterminate state
 */
export const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  (
    {
      label,
      description,
      indeterminate = false,
      error,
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
    const internalRef = useRef<HTMLInputElement>(null)
    const checkboxRef = (ref as React.RefObject<HTMLInputElement>) || internalRef
    const hasError = Boolean(error)

    // Handle indeterminate state
    useEffect(() => {
      if (checkboxRef.current) {
        checkboxRef.current.indeterminate = indeterminate
      }
    }, [indeterminate, checkboxRef])

    return (
      <div className={cn('flex items-start', wrapperClassName)}>
        <div className="flex items-center h-5">
          <div className="relative">
            <input
              ref={checkboxRef}
              type="checkbox"
              id={id}
              className={cn(
                'peer h-5 w-5 cursor-pointer appearance-none rounded border-2 transition-all',
                'checked:border-primary-600 checked:bg-primary-600',
                'dark:checked:border-primary-500 dark:checked:bg-primary-500',
                'focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2',
                'disabled:cursor-not-allowed disabled:opacity-50',
                hasError
                  ? 'border-error-500 dark:border-error-400'
                  : 'border-gray-300 dark:border-gray-600',
                className
              )}
              disabled={disabled}
              aria-invalid={hasError}
              aria-describedby={error ? `${id}-error` : undefined}
              {...props}
            />
            
            {/* Check icon */}
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center text-white opacity-0 peer-checked:opacity-100 transition-opacity">
              {indeterminate ? (
                <Minus className="h-3 w-3" strokeWidth={3} />
              ) : (
                <Check className="h-3 w-3" strokeWidth={3} />
              )}
            </div>
          </div>
        </div>

        {(label || description) && (
          <div className="ml-3 flex-1">
            {label && (
              <label
                htmlFor={id}
                className={cn(
                  'block text-sm font-medium cursor-pointer',
                  hasError
                    ? 'text-error-600 dark:text-error-400'
                    : 'text-gray-700 dark:text-gray-300',
                  disabled && 'cursor-not-allowed opacity-50'
                )}
              >
                {label}
              </label>
            )}
            
            {description && (
              <p
                className={cn(
                  'mt-0.5 text-sm',
                  hasError
                    ? 'text-error-500 dark:text-error-400'
                    : 'text-gray-500 dark:text-gray-400',
                  disabled && 'opacity-50'
                )}
              >
                {description}
              </p>
            )}
          </div>
        )}

        {error && (
          <p
            id={`${id}-error`}
            className="ml-8 mt-1 text-sm text-error-600 dark:text-error-400"
            role="alert"
          >
            {error}
          </p>
        )}
      </div>
    )
  }
)

Checkbox.displayName = 'Checkbox'

export default Checkbox
