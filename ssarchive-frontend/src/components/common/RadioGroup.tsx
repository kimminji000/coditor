import React, { useId } from 'react'
import { cn } from '@utils/cn'

/**
 * Radio Option Type
 */
export interface RadioOption {
  value: string
  label: string
  description?: string
  disabled?: boolean
}

/**
 * RadioGroup Component Props
 * 
 * @example
 * ```tsx
 * <RadioGroup
 *   label="Choose a plan"
 *   name="plan"
 *   options={[
 *     { value: 'free', label: 'Free', description: 'Basic features' },
 *     { value: 'pro', label: 'Pro', description: 'Advanced features' },
 *   ]}
 *   value={selectedPlan}
 *   onChange={(e) => setSelectedPlan(e.target.value)}
 * />
 * ```
 */
export interface RadioGroupProps {
  /**
   * Group label
   */
  label?: string
  
  /**
   * Radio options
   */
  options: RadioOption[]
  
  /**
   * Name attribute for all radio inputs
   */
  name: string
  
  /**
   * Currently selected value
   */
  value?: string
  
  /**
   * Change handler
   */
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void
  
  /**
   * Layout orientation
   */
  orientation?: 'horizontal' | 'vertical'
  
  /**
   * Error message to display
   */
  error?: string
  
  /**
   * Helper text to display below the group
   */
  helperText?: string
  
  /**
   * Disable all radio buttons
   */
  disabled?: boolean
  
  /**
   * Additional CSS classes for the wrapper
   */
  className?: string
}

/**
 * RadioGroup component for selecting one option from multiple choices
 */
export const RadioGroup: React.FC<RadioGroupProps> = ({
  label,
  options,
  name,
  value,
  onChange,
  orientation = 'vertical',
  error,
  helperText,
  disabled = false,
  className,
}) => {
  const generatedId = useId()
  const groupId = `radio-group-${generatedId}`
  const hasError = Boolean(error)

  return (
    <div className={cn('w-full', className)} role="radiogroup" aria-labelledby={label ? groupId : undefined}>
      {label && (
        <label
          id={groupId}
          className={cn(
            'mb-2 block text-sm font-medium',
            hasError
              ? 'text-error-600 dark:text-error-400'
              : 'text-gray-700 dark:text-gray-300',
            disabled && 'opacity-50'
          )}
        >
          {label}
        </label>
      )}

      <div
        className={cn(
          'space-y-3',
          orientation === 'horizontal' && 'flex flex-wrap gap-4 space-y-0'
        )}
      >
        {options.map((option, index) => {
          const optionId = `${name}-${option.value}-${index}`
          const isChecked = value === option.value
          const isDisabled = disabled || option.disabled

          return (
            <div key={option.value} className="flex items-start">
              <div className="flex items-center h-5">
                <div className="relative">
                  <input
                    type="radio"
                    id={optionId}
                    name={name}
                    value={option.value}
                    checked={isChecked}
                    onChange={onChange}
                    disabled={isDisabled}
                    className={cn(
                      'peer h-5 w-5 cursor-pointer appearance-none rounded-full border-2 transition-all',
                      'checked:border-primary-600 checked:bg-white dark:checked:bg-gray-800',
                      'focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2',
                      'disabled:cursor-not-allowed disabled:opacity-50',
                      hasError
                        ? 'border-error-500 dark:border-error-400'
                        : 'border-gray-300 dark:border-gray-600'
                    )}
                    aria-describedby={error ? `${groupId}-error` : undefined}
                  />
                  
                  {/* Radio dot */}
                  <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-0 peer-checked:opacity-100 transition-opacity">
                    <div className="h-2.5 w-2.5 rounded-full bg-primary-600 dark:bg-primary-500" />
                  </div>
                </div>
              </div>

              {(option.label || option.description) && (
                <div className="ml-3 flex-1">
                  <label
                    htmlFor={optionId}
                    className={cn(
                      'block text-sm font-medium cursor-pointer',
                      hasError
                        ? 'text-error-600 dark:text-error-400'
                        : 'text-gray-700 dark:text-gray-300',
                      isDisabled && 'cursor-not-allowed opacity-50'
                    )}
                  >
                    {option.label}
                  </label>
                  
                  {option.description && (
                    <p
                      className={cn(
                        'mt-0.5 text-sm',
                        hasError
                          ? 'text-error-500 dark:text-error-400'
                          : 'text-gray-500 dark:text-gray-400',
                        isDisabled && 'opacity-50'
                      )}
                    >
                      {option.description}
                    </p>
                  )}
                </div>
              )}
            </div>
          )
        })}
      </div>

      {error && (
        <p
          id={`${groupId}-error`}
          className="mt-2 text-sm text-error-600 dark:text-error-400"
          role="alert"
        >
          {error}
        </p>
      )}

      {!error && helperText && (
        <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
          {helperText}
        </p>
      )}
    </div>
  )
}

RadioGroup.displayName = 'RadioGroup'

export default RadioGroup
