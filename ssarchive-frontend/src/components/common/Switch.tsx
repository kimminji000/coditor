import React, { useId } from 'react'
import { cn } from '@utils/cn'

/**
 * Switch Component Props
 * 
 * @example
 * ```tsx
 * <Switch
 *   label="Enable notifications"
 *   checked={enabled}
 *   onChange={(e) => setEnabled(e.target.checked)}
 * />
 * 
 * <Switch
 *   label="Dark mode"
 *   description="Switch between light and dark themes"
 *   checked={isDark}
 *   onChange={(e) => setIsDark(e.target.checked)}
 * />
 * ```
 */
export interface SwitchProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> {
  /**
   * Switch label
   */
  label?: string
  
  /**
   * Description text below the label
   */
  description?: string
  
  /**
   * Size variant
   */
  size?: 'sm' | 'md' | 'lg'
  
  /**
   * Additional CSS classes for the wrapper
   */
  wrapperClassName?: string
}

/**
 * Size class mappings
 */
const sizeClasses = {
  sm: {
    track: 'h-5 w-9',
    thumb: 'h-4 w-4',
    translate: 'translate-x-4',
  },
  md: {
    track: 'h-6 w-11',
    thumb: 'h-5 w-5',
    translate: 'translate-x-5',
  },
  lg: {
    track: 'h-7 w-14',
    thumb: 'h-6 w-6',
    translate: 'translate-x-7',
  },
}

/**
 * Switch (Toggle) component for binary on/off states
 */
export const Switch = React.forwardRef<HTMLInputElement, SwitchProps>(
  (
    {
      label,
      description,
      size = 'md',
      className,
      wrapperClassName,
      disabled,
      checked,
      id: providedId,
      ...props
    },
    ref
  ) => {
    const generatedId = useId()
    const id = providedId || generatedId
    const sizes = sizeClasses[size]

    return (
      <div className={cn('flex items-start justify-between gap-4', wrapperClassName)}>
        {(label || description) && (
          <div className="flex-1">
            {label && (
              <label
                htmlFor={id}
                className={cn(
                  'block text-sm font-medium cursor-pointer',
                  'text-gray-700 dark:text-gray-300',
                  disabled && 'cursor-not-allowed opacity-50'
                )}
              >
                {label}
              </label>
            )}
            
            {description && (
              <p
                className={cn(
                  'mt-0.5 text-sm text-gray-500 dark:text-gray-400',
                  disabled && 'opacity-50'
                )}
              >
                {description}
              </p>
            )}
          </div>
        )}

        <div className="flex items-center">
          <label htmlFor={id} className="relative inline-block cursor-pointer">
            <input
              ref={ref}
              type="checkbox"
              id={id}
              className="peer sr-only"
              disabled={disabled}
              checked={checked}
              role="switch"
              aria-checked={checked}
              {...props}
            />
            
            {/* Track */}
            <div
              className={cn(
                'rounded-full transition-colors duration-200',
                'peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-primary-500 peer-focus:ring-offset-2',
                'peer-disabled:cursor-not-allowed peer-disabled:opacity-50',
                'peer-checked:bg-primary-600 dark:peer-checked:bg-primary-500',
                'bg-gray-300 dark:bg-gray-600',
                sizes.track,
                className
              )}
            />
            
            {/* Thumb */}
            <div
              className={cn(
                'absolute left-0.5 top-1/2 -translate-y-1/2',
                'rounded-full bg-white shadow-sm',
                'transition-transform duration-200',
                'peer-checked:' + sizes.translate,
                sizes.thumb
              )}
            />
          </label>
        </div>
      </div>
    )
  }
)

Switch.displayName = 'Switch'

export default Switch
