import { motion } from 'framer-motion'
import { pageVariants, slideVariants, scaleVariants } from '@/utils/animations'

/**
 * PageTransition component props
 */
export interface PageTransitionProps {
  /**
   * Page content
   */
  children: React.ReactNode

  /**
   * Animation variant type
   */
  variant?: 'fade' | 'slide-left' | 'slide-right' | 'scale'

  /**
   * Additional CSS classes
   */
  className?: string
}

/**
 * PageTransition Component
 * Wrapper component for smooth page transitions using Framer Motion
 *
 * @example
 * ```tsx
 * <PageTransition variant="fade">
 *   <DashboardPage />
 * </PageTransition>
 * ```
 */
export function PageTransition({
  children,
  variant = 'fade',
  className = '',
}: PageTransitionProps) {
  // Select animation variants based on type
  const variantsMap = {
    fade: pageVariants,
    'slide-left': slideVariants.left,
    'slide-right': slideVariants.right,
    scale: scaleVariants,
  }

  const selectedVariants = variantsMap[variant]

  return (
    <motion.div
      initial={selectedVariants.initial}
      animate={selectedVariants.animate}
      exit={selectedVariants.exit}
      className={className}
    >
      {children}
    </motion.div>
  )
}

PageTransition.displayName = 'PageTransition'

export default PageTransition
