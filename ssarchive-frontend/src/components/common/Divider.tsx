import React from 'react'
import { cn } from '@utils/cn'

/**
 * Divider Component Props
 * 
 * @example
 * ```tsx
 * <Divider />
 * 
 * <Divider orientation="vertical" />
 * 
 * <Divider label="OR" />
 * 
 * <Divider label="Continue" labelPosition="left" />
 * ```
 */
export interface DividerProps extends React.HTMLAttributes<HTMLDivElement> {
  /**
   * Divider orientation
   */
  orientation?: 'horizontal' | 'vertical'
  
  /**
   * Optional text label to display in the divider
   */
  label?: string
  
  /**
   * Position of the label (only for horizontal orientation)
   */
  labelPosition?: 'left' | 'center' | 'right'
  
  /**
   * Spacing around the divider
   */
  spacing?: 'none' | 'sm' | 'md' | 'lg'
  
  /**
   * Additional CSS classes
   */
  className?: string
}

/**
 * Spacing class mappings for horizontal dividers
 */
const horizontalSpacingStyles: Record<NonNullable<DividerProps['spacing']>, string> = {
  none: 'my-0',
  sm: 'my-2',
  md: 'my-4',
  lg: 'my-6',
}

/**
 * Spacing class mappings for vertical dividers
 */
const verticalSpacingStyles: Record<NonNullable<DividerProps['spacing']>, string> = {
  none: 'mx-0',
  sm: 'mx-2',
  md: 'mx-4',
  lg: 'mx-6',
}

/**
 * Label position alignment mappings
 */
const labelPositionStyles: Record<NonNullable<DividerProps['labelPosition']>, string> = {
  left: 'justify-start',
  center: 'justify-center',
  right: 'justify-end',
}

/**
 * Divider component for visual separation of content
 */
export const Divider = React.forwardRef<HTMLDivElement, DividerProps>(
  (
    {
      orientation = 'horizontal',
      label,
      labelPosition = 'center',
      spacing = 'md',
      className,
      ...props
    },
    ref
  ) => {
    if (orientation === 'vertical') {
      return (
        <div
          ref={ref}
          className={cn(
            'inline-block h-full w-px',
            'bg-gray-200 dark:bg-gray-700',
            verticalSpacingStyles[spacing],
            className
          )}
          role="separator"
          aria-orientation="vertical"
          {...props}
        />
      )
    }

    // Horizontal divider with optional label
    if (label) {
      return (
        <div
          ref={ref}
          className={cn(
            'flex items-center',
            horizontalSpacingStyles[spacing],
            labelPositionStyles[labelPosition],
            className
          )}
          role="separator"
          aria-label={label}
          {...props}
        >
          {labelPosition !== 'left' && (
            <div className="flex-1 border-t border-gray-200 dark:border-gray-700" />
          )}
          <span className="px-3 text-sm text-gray-500 dark:text-gray-400 whitespace-nowrap">
            {label}
          </span>
          {labelPosition !== 'right' && (
            <div className="flex-1 border-t border-gray-200 dark:border-gray-700" />
          )}
        </div>
      )
    }

    // Simple horizontal divider (using div instead of hr for consistent ref type)
    return (
      <div
        ref={ref}
        className={cn(
          'border-0 border-t border-gray-200 dark:border-gray-700',
          horizontalSpacingStyles[spacing],
          className
        )}
        role="separator"
        {...props}
      />
    )
  }
)

Divider.displayName = 'Divider'

export default Divider
