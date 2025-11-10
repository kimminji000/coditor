import React, { useId } from 'react'
import { ChevronDown } from 'lucide-react'
import { cn } from '@utils/cn'

/**
 * Select Option Type
 */
export interface SelectOption {
  value: string
  label: string
  disabled?: boolean
}

/**
 * Select Component Props
 * 
 * @example
 * ```tsx
 * <Select
 *   label="Choose a category"
 *   options={[
 *     { value: 'web', label: 'Web Development' },
 *     { value: 'mobile', label: 'Mobile Development' },
 *   ]}
 *   value={selectedValue}
 *   onChange={(e) => setSelectedValue(e.target.value)}
 * />
 * ```
 */
export interface SelectProps extends Omit<React.SelectHTMLAttributes<HTMLSelectElement>, 'size'> {
  /**
   * Select label
   */
  label?: string
  
  /**
   * Error message to display
   */
  error?: string
  
  /**
   * Helper text to display below select
   */
  helperText?: string
  
  /**
   * Options to display in the select
   */
  options: SelectOption[]
  
  /**
   * Placeholder option text
   */
  placeholder?: string
  
  /**
   * Make select full width
   */
  fullWidth?: boolean
  
  /**
   * Additional CSS classes for the select element
   */
  className?: string
  
  /**
   * Additional CSS classes for the wrapper div
   */
  wrapperClassName?: string
}

/**
 * Base select styles
 */
const baseSelectStyles = cn(
  'w-full appearance-none rounded-lg border bg-white dark:bg-gray-800',
  'px-3 py-2 pr-10 text-base',
  'text-gray-900 dark:text-gray-100',
  'transition-colors duration-200',
  'focus:outline-none focus:ring-2 focus:ring-offset-0',
  'disabled:cursor-not-allowed disabled:opacity-50 disabled:bg-gray-50 dark:disabled:bg-gray-900',
  'cursor-pointer'
)

/**
 * Select state styles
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
 * Select component for dropdown selections
 */
export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  (
    {
      label,
      error,
      helperText,
      options,
      placeholder,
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
          <select
            ref={ref}
            id={id}
            className={cn(
              baseSelectStyles,
              hasError ? stateStyles.error : stateStyles.default,
              className
            )}
            disabled={disabled}
            aria-invalid={hasError}
            aria-describedby={
              error ? `${id}-error` : helperText ? `${id}-helper` : undefined
            }
            {...props}
          >
            {placeholder && (
              <option value="" disabled>
                {placeholder}
              </option>
            )}
            {options.map(option => (
              <option key={option.value} value={option.value} disabled={option.disabled}>
                {option.label}
              </option>
            ))}
          </select>

          {/* Chevron Icon */}
          <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2">
            <ChevronDown
              className={cn(
                'h-5 w-5',
                hasError
                  ? 'text-error-500 dark:text-error-400'
                  : 'text-gray-400 dark:text-gray-500'
              )}
            />
          </div>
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

Select.displayName = 'Select'

export default Select
