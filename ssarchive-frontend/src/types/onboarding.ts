/**
 * Onboarding Types
 * Type definitions for the onboarding flow
 */

/**
 * Onboarding slide data structure
 */
export interface OnboardingSlide {
  /**
   * Unique identifier for the slide
   */
  id: number
  
  /**
   * Slide title
   */
  title: string
  
  /**
   * Slide description text
   */
  description: string
  
  /**
   * Illustration component name or image path
   */
  illustration: string
  
  /**
   * Optional list of key features for this slide
   */
  features?: string[]
  
  /**
   * Optional primary color for the slide
   */
  color?: 'primary' | 'secondary' | 'success' | 'info'
}

/**
 * Onboarding completion status
 */
export interface OnboardingStatus {
  /**
   * Whether onboarding has been completed
   */
  completed: boolean
  
  /**
   * Timestamp of completion
   */
  completedAt?: string
  
  /**
   * Last viewed slide index
   */
  lastSlide?: number
}
