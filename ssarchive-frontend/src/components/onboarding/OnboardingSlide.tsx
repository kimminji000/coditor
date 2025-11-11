import React from 'react'
import { motion } from 'framer-motion'
import { CheckCircle2 } from 'lucide-react'
import { Typography } from '@components/common'
import { cn } from '@utils/cn'
import type { OnboardingSlide as OnboardingSlideType } from '../../types/onboarding'
import { getIllustration } from './OnboardingIllustrations'

/**
 * OnboardingSlide Component Props
 */
export interface OnboardingSlideProps {
  /**
   * Slide data to display
   */
  slide: OnboardingSlideType
  
  /**
   * Additional CSS classes
   */
  className?: string
}

/**
 * Animation variants for slide content
 */
const slideVariants = {
  initial: {
    opacity: 0,
    y: 20,
  },
  animate: {
    opacity: 1,
    y: 0,
  },
  exit: {
    opacity: 0,
    y: -20,
  },
}

/**
 * Animation variants for feature list
 */
const featureVariants = {
  initial: { opacity: 0, x: -10 },
  animate: (index: number) => ({
    opacity: 1,
    x: 0,
    transition: {
      delay: 0.3 + index * 0.1,
      duration: 0.4,
    },
  }),
}

/**
 * OnboardingSlide component
 * Displays a single onboarding slide with illustration and content
 */
export const OnboardingSlide: React.FC<OnboardingSlideProps> = ({ slide, className }) => {
  const Illustration = getIllustration(slide.illustration)

  return (
    <motion.div
      variants={slideVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={{ duration: 0.5 }}
      className={cn(
        'flex flex-col items-center justify-center',
        'px-6 py-8 sm:px-12 md:px-16',
        'max-w-3xl mx-auto',
        className
      )}
    >
      {/* Illustration */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="mb-8 sm:mb-12"
      >
        <Illustration />
      </motion.div>

      {/* Title */}
      <Typography
        variant="display"
        className={cn(
          'text-center mb-4 sm:mb-6',
          'text-3xl sm:text-4xl md:text-5xl',
          slide.color === 'primary' && 'text-primary-600 dark:text-primary-400',
          slide.color === 'secondary' && 'text-secondary-600 dark:text-secondary-400',
          slide.color === 'success' && 'text-success-600 dark:text-success-400',
          slide.color === 'info' && 'text-blue-600 dark:text-blue-400'
        )}
      >
        {slide.title}
      </Typography>

      {/* Description */}
      <Typography
        variant="bodyLarge"
        color="muted"
        className="text-center mb-8 sm:mb-10 max-w-2xl"
      >
        {slide.description}
      </Typography>

      {/* Features List */}
      {slide.features && slide.features.length > 0 && (
        <div className="w-full max-w-md space-y-3">
          {slide.features.map((feature, index) => (
            <motion.div
              key={index}
              custom={index}
              variants={featureVariants}
              initial="initial"
              animate="animate"
              className={cn(
                'flex items-center gap-3 p-3 rounded-lg',
                'bg-gray-50 dark:bg-gray-800/50',
                'border border-gray-200 dark:border-gray-700'
              )}
            >
              <CheckCircle2
                className={cn(
                  'h-5 w-5 flex-shrink-0',
                  slide.color === 'primary' && 'text-primary-500',
                  slide.color === 'secondary' && 'text-secondary-500',
                  slide.color === 'success' && 'text-success-500',
                  slide.color === 'info' && 'text-blue-500'
                )}
              />
              <Typography variant="body" className="flex-1">
                {feature}
              </Typography>
            </motion.div>
          ))}
        </div>
      )}
    </motion.div>
  )
}

export default OnboardingSlide
