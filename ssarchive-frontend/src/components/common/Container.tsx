import React from 'react'
import { cn } from '@utils/cn'

/**
 * Container Component Props
 * 
 * @example
 * ```tsx
 * <Container>
 *   <h1>Page Content</h1>
 *   <p>Centered and responsive container</p>
 * </Container>
 * 
 * <Container maxWidth="4xl" padding="lg">
 *   Custom max width and padding
 * </Container>
 * ```
 */
export interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  /**
   * Container content
   */
  children: React.ReactNode
  
  /**
   * Maximum width of the container
   */
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl' | '4xl' | '5xl' | '6xl' | '7xl' | 'full'
  
  /**
   * Horizontal padding size (responsive)
   */
  padding?: 'none' | 'sm' | 'md' | 'lg' | 'xl'
  
  /**
   * Center the container
   */
  center?: boolean
  
  /**
   * Additional CSS classes
   */
  className?: string
}

/**
 * Max width class mappings
 */
const maxWidthStyles: Record<NonNullable<ContainerProps['maxWidth']>, string> = {
  sm: 'max-w-sm',
  md: 'max-w-md',
  lg: 'max-w-lg',
  xl: 'max-w-xl',
  '2xl': 'max-w-2xl',
  '3xl': 'max-w-3xl',
  '4xl': 'max-w-4xl',
  '5xl': 'max-w-5xl',
  '6xl': 'max-w-6xl',
  '7xl': 'max-w-7xl',
  full: 'max-w-full',
}

/**
 * Responsive padding mappings
 */
const paddingStyles: Record<NonNullable<ContainerProps['padding']>, string> = {
  none: 'px-0',
  sm: 'px-4',
  md: 'px-4 sm:px-6',
  lg: 'px-4 sm:px-6 lg:px-8',
  xl: 'px-6 sm:px-8 lg:px-12',
}

/**
 * Container component for consistent page layout and content width
 */
export const Container = React.forwardRef<HTMLDivElement, ContainerProps>(
  (
    {
      children,
      maxWidth = '7xl',
      padding = 'lg',
      center = true,
      className,
      ...props
    },
    ref
  ) => {
    return (
      <div
        ref={ref}
        className={cn(
          'w-full',
          maxWidthStyles[maxWidth],
          paddingStyles[padding],
          center && 'mx-auto',
          className
        )}
        {...props}
      >
        {children}
      </div>
    )
  }
)

Container.displayName = 'Container'

export default Container
