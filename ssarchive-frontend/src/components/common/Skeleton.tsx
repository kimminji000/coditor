/**
 * Skeleton component props
 */
export interface SkeletonProps {
  /**
   * Width of the skeleton
   */
  width?: string | number

  /**
   * Height of the skeleton
   */
  height?: string | number

  /**
   * Skeleton variant
   */
  variant?: 'text' | 'circular' | 'rectangular'

  /**
   * Animation type
   */
  animation?: 'pulse' | 'wave' | 'none'

  /**
   * Number of skeleton lines (for text variant)
   */
  count?: number

  /**
   * Additional CSS classes
   */
  className?: string
}

/**
 * Convert width/height to CSS value
 */
const toCssValue = (value: string | number | undefined): string | undefined => {
  if (value === undefined) return undefined
  return typeof value === 'number' ? `${value}px` : value
}

/**
 * Variant class mapping
 */
const variantClasses = {
  text: 'rounded',
  circular: 'rounded-full',
  rectangular: 'rounded-lg',
}

/**
 * Default heights for variants
 */
const defaultHeights = {
  text: '16px',
  circular: '48px',
  rectangular: '200px',
}

/**
 * Animation class mapping
 */
const animationClasses = {
  pulse: 'animate-pulse',
  wave: 'skeleton-wave',
  none: '',
}

/**
 * Skeleton Component
 * Loading placeholder with customizable shape and animation
 */
export function Skeleton({
  width = '100%',
  height,
  variant = 'text',
  animation = 'pulse',
  count = 1,
  className = '',
}: SkeletonProps) {
  const skeletonHeight = height || defaultHeights[variant]
  const cssWidth = toCssValue(width)
  const cssHeight = toCssValue(skeletonHeight)

  // For circular variant, width should equal height
  const circularSize = variant === 'circular' ? cssHeight : cssWidth

  const baseClasses = `
    bg-gray-200 dark:bg-gray-700
    ${variantClasses[variant]}
    ${animationClasses[animation]}
    ${className}
  `

  // Single skeleton
  if (count === 1) {
    return (
      <div
        className={baseClasses}
        style={{
          width: variant === 'circular' ? circularSize : cssWidth,
          height: cssHeight,
        }}
      />
    )
  }

  // Multiple skeletons (text lines)
  return (
    <div className="flex flex-col gap-2">
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className={baseClasses}
          style={{
            width: index === count - 1 ? '80%' : cssWidth, // Last line shorter
            height: cssHeight,
          }}
        />
      ))}
    </div>
  )
}

/**
 * Wave animation CSS (should be added to global styles if using wave animation)
 */
export const skeletonWaveStyles = `
@keyframes skeleton-wave {
  0% {
    background-position: -200px 0;
  }
  100% {
    background-position: calc(200px + 100%) 0;
  }
}

.skeleton-wave {
  background: linear-gradient(
    90deg,
    rgba(229, 231, 235, 1) 0px,
    rgba(209, 213, 219, 1) 40px,
    rgba(229, 231, 235, 1) 80px
  );
  background-size: 200px 100%;
  animation: skeleton-wave 1.2s ease-in-out infinite;
}

.dark .skeleton-wave {
  background: linear-gradient(
    90deg,
    rgba(55, 65, 81, 1) 0px,
    rgba(75, 85, 99, 1) 40px,
    rgba(55, 65, 81, 1) 80px
  );
}
`

Skeleton.displayName = 'Skeleton'

export default Skeleton
