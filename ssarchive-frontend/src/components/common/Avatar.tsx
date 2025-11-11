import React, { useState } from 'react'
import { User } from 'lucide-react'
import { cn } from '@utils/cn'

/**
 * Avatar Component Props
 * 
 * @example
 * ```tsx
 * <Avatar src="/user.jpg" alt="John Doe" />
 * 
 * <Avatar name="John Doe" />
 * 
 * <Avatar name="Jane Smith" size="lg" status="online" />
 * 
 * <Avatar>
 *   <CustomIcon />
 * </Avatar>
 * ```
 */
export interface AvatarProps extends React.HTMLAttributes<HTMLDivElement> {
  /**
   * Image source URL
   */
  src?: string
  
  /**
   * Alt text for the image
   */
  alt?: string
  
  /**
   * Name to generate initials from (used when no src is provided)
   */
  name?: string
  
  /**
   * Avatar size
   */
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'
  
  /**
   * Online status indicator
   */
  status?: 'online' | 'offline' | 'away' | 'busy'
  
  /**
   * Shape of the avatar
   */
  shape?: 'circle' | 'square'
  
  /**
   * Custom content (overrides image and initials)
   */
  children?: React.ReactNode
  
  /**
   * Additional CSS classes
   */
  className?: string
}

/**
 * Size class mappings
 */
const sizeStyles: Record<NonNullable<AvatarProps['size']>, string> = {
  xs: 'h-6 w-6 text-xs',
  sm: 'h-8 w-8 text-sm',
  md: 'h-10 w-10 text-base',
  lg: 'h-12 w-12 text-lg',
  xl: 'h-16 w-16 text-xl',
  '2xl': 'h-20 w-20 text-2xl',
}

/**
 * Status indicator size mappings
 */
const statusSizes: Record<NonNullable<AvatarProps['size']>, string> = {
  xs: 'h-1.5 w-1.5 ring-1',
  sm: 'h-2 w-2 ring-1',
  md: 'h-2.5 w-2.5 ring-2',
  lg: 'h-3 w-3 ring-2',
  xl: 'h-4 w-4 ring-2',
  '2xl': 'h-5 w-5 ring-2',
}

/**
 * Status color mappings
 */
const statusColors: Record<NonNullable<AvatarProps['status']>, string> = {
  online: 'bg-success-500',
  offline: 'bg-gray-400',
  away: 'bg-warning-500',
  busy: 'bg-error-500',
}

/**
 * Generate initials from name
 */
function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/)
  if (parts.length === 1) {
    return parts[0].charAt(0).toUpperCase()
  }
  return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase()
}

/**
 * Avatar component for displaying user profile images or initials
 */
export const Avatar = React.forwardRef<HTMLDivElement, AvatarProps>(
  (
    {
      src,
      alt,
      name,
      size = 'md',
      status,
      shape = 'circle',
      children,
      className,
      ...props
    },
    ref
  ) => {
    const [imageError, setImageError] = useState(false)
    const showImage = src && !imageError
    const initials = name ? getInitials(name) : ''

    return (
      <div
        ref={ref}
        className={cn('relative inline-flex flex-shrink-0', className)}
        {...props}
      >
        <div
          className={cn(
            'flex items-center justify-center overflow-hidden',
            'bg-gray-200 dark:bg-gray-700',
            'text-gray-600 dark:text-gray-300',
            'font-semibold',
            sizeStyles[size],
            shape === 'circle' ? 'rounded-full' : 'rounded-lg'
          )}
        >
          {children ? (
            children
          ) : showImage ? (
            <img
              src={src}
              alt={alt || name || 'Avatar'}
              className="h-full w-full object-cover"
              onError={() => setImageError(true)}
            />
          ) : initials ? (
            <span>{initials}</span>
          ) : (
            <User className="h-1/2 w-1/2" />
          )}
        </div>

        {status && (
          <span
            className={cn(
              'absolute bottom-0 right-0',
              'rounded-full',
              'ring-white dark:ring-gray-800',
              statusSizes[size],
              statusColors[status]
            )}
            aria-label={`Status: ${status}`}
          />
        )}
      </div>
    )
  }
)

Avatar.displayName = 'Avatar'

export default Avatar
