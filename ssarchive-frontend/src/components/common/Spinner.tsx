import { Loader2 } from 'lucide-react'

/**
 * Spinner Component Props
 *
 * @example
 * ```tsx
 * <Spinner size="md" />
 * <Spinner size="lg" color="primary" text="Loading..." />
 * ```
 */
export interface SpinnerProps {
  /**
   * Size of the spinner
   */
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl'

  /**
   * Color variant
   */
  color?: 'primary' | 'secondary' | 'white' | 'gray'

  /**
   * Optional text to display below spinner
   */
  text?: string

  /**
   * Additional CSS classes
   */
  className?: string
}

/**
 * Size class mappings (in pixels)
 */
const sizeClasses = {
  xs: 'h-3 w-3', // 12px
  sm: 'h-4 w-4', // 16px
  md: 'h-6 w-6', // 24px
  lg: 'h-8 w-8', // 32px
  xl: 'h-12 w-12', // 48px
}

/**
 * Color class mappings
 */
const colorClasses = {
  primary: 'text-blue-600 dark:text-blue-400',
  secondary: 'text-gray-600 dark:text-gray-400',
  white: 'text-white',
  gray: 'text-gray-600 dark:text-gray-400',
}

/**
 * Spinner Component
 * Animated loading spinner using Lucide React icon
 */
export function Spinner({
  size = 'md',
  color = 'primary',
  text,
  className = '',
}: SpinnerProps) {
  return (
    <div className={`flex flex-col items-center justify-center gap-2 ${className}`}>
      <Loader2
        className={`
          ${sizeClasses[size]}
          ${colorClasses[color]}
          animate-spin
        `}
      />
      {text && (
        <p
          className={`
            text-sm text-gray-600 dark:text-gray-400
            ${size === 'xs' || size === 'sm' ? 'text-xs' : 'text-sm'}
          `}
        >
          {text}
        </p>
      )}
    </div>
  )
}

Spinner.displayName = 'Spinner'

export default Spinner
