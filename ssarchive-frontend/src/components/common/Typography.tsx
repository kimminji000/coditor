import React from 'react'
import { cn } from '@utils/cn'
import { typographyClasses, type TypographyVariant } from '@constants/typography'

/**
 * Typography Component Props
 * 
 * @example
 * ```tsx
 * <Typography variant="h1">Main Heading</Typography>
 * <Typography variant="body" className="text-gray-600">
 *   Body text content
 * </Typography>
 * <Typography variant="caption" as="span">Helper text</Typography>
 * ```
 */
export interface TypographyProps {
  /**
   * Typography variant defining size, weight, and other styles
   */
  variant?: TypographyVariant
  
  /**
   * Content to be rendered
   */
  children: React.ReactNode
  
  /**
   * Additional CSS classes
   */
  className?: string
  
  /**
   * HTML element to render as
   * @default Automatically determined by variant
   */
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'span' | 'div' | 'code'
  
  /**
   * Text color
   * @default 'default' (inherits or uses semantic colors)
   */
  color?: 'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'muted'
  
  /**
   * Text alignment
   */
  align?: 'left' | 'center' | 'right' | 'justify'
  
  /**
   * Truncate text with ellipsis
   */
  truncate?: boolean
  
  /**
   * Number of lines to show before truncating
   */
  lineClamp?: number
}

/**
 * Default HTML element mapping for each variant
 */
const defaultElements: Record<TypographyVariant, NonNullable<TypographyProps['as']>> = {
  display: 'h1',
  h1: 'h1',
  h2: 'h2',
  h3: 'h3',
  h4: 'h4',
  h5: 'h5',
  h6: 'h6',
  body: 'p',
  bodyLarge: 'p',
  bodySmall: 'p',
  caption: 'span',
  code: 'code',
}

/**
 * Color class mappings
 */
const colorClasses: Record<NonNullable<TypographyProps['color']>, string> = {
  default: 'text-gray-900 dark:text-gray-100',
  primary: 'text-primary-600 dark:text-primary-400',
  secondary: 'text-secondary-600 dark:text-secondary-400',
  success: 'text-success-600 dark:text-success-400',
  warning: 'text-warning-600 dark:text-warning-400',
  error: 'text-error-600 dark:text-error-400',
  muted: 'text-gray-600 dark:text-gray-400',
}

/**
 * Alignment class mappings
 */
const alignClasses: Record<NonNullable<TypographyProps['align']>, string> = {
  left: 'text-left',
  center: 'text-center',
  right: 'text-right',
  justify: 'text-justify',
}

/**
 * Typography component for consistent text styling across the application
 */
export const Typography = React.forwardRef<HTMLElement, TypographyProps>(
  (
    {
      variant = 'body',
      children,
      className,
      as,
      color = 'default',
      align,
      truncate = false,
      lineClamp,
      ...props
    },
    ref
  ) => {
    const Component = (as || defaultElements[variant]) as React.ElementType

    const classes = cn(
      typographyClasses[variant],
      colorClasses[color],
      align && alignClasses[align],
      truncate && 'truncate',
      lineClamp && `line-clamp-${lineClamp}`,
      className
    )

    return React.createElement(
      Component,
      { ref, className: classes, ...props },
      children
    )
  }
)

Typography.displayName = 'Typography'

export default Typography
