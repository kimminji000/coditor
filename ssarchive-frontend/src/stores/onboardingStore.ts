import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { ONBOARDING_SLIDES } from '@constants/onboarding'

/**
 * Onboarding Store State Interface
 */
interface OnboardingState {
  /**
   * Whether the user has completed onboarding
   */
  isCompleted: boolean

  /**
   * Current slide index (0-based)
   */
  currentSlide: number

  /**
   * Total number of slides
   */
  totalSlides: number

  /**
   * Mark onboarding as completed
   */
  completeOnboarding: () => void

  /**
   * Set the current slide index
   */
  setCurrentSlide: (slide: number) => void

  /**
   * Reset onboarding to initial state
   */
  resetOnboarding: () => void

  /**
   * Check if onboarding is completed
   */
  checkOnboardingStatus: () => boolean

  /**
   * Navigate to next slide
   */
  nextSlide: () => void

  /**
   * Navigate to previous slide
   */
  previousSlide: () => void

  /**
   * Check if current slide is the first one
   */
  isFirstSlide: () => boolean

  /**
   * Check if current slide is the last one
   */
  isLastSlide: () => boolean
}

/**
 * Onboarding Store
 * Manages onboarding flow state with localStorage persistence
 */
export const useOnboardingStore = create<OnboardingState>()(
  persist(
    (set, get) => ({
      isCompleted: false,
      currentSlide: 0,
      totalSlides: ONBOARDING_SLIDES.length,

      completeOnboarding: () => {
        set({ isCompleted: true })
      },

      setCurrentSlide: (slide: number) => {
        const { totalSlides } = get()
        if (slide >= 0 && slide < totalSlides) {
          set({ currentSlide: slide })
        }
      },

      resetOnboarding: () => {
        set({
          isCompleted: false,
          currentSlide: 0,
        })
      },

      checkOnboardingStatus: () => {
        return get().isCompleted
      },

      nextSlide: () => {
        const { currentSlide, totalSlides } = get()
        if (currentSlide < totalSlides - 1) {
          set({ currentSlide: currentSlide + 1 })
        }
      },

      previousSlide: () => {
        const { currentSlide } = get()
        if (currentSlide > 0) {
          set({ currentSlide: currentSlide - 1 })
        }
      },

      isFirstSlide: () => {
        return get().currentSlide === 0
      },

      isLastSlide: () => {
        const { currentSlide, totalSlides } = get()
        return currentSlide === totalSlides - 1
      },
    }),
    {
      name: 'onboarding_completed',
      partialize: (state) => ({
        isCompleted: state.isCompleted,
      }),
    }
  )
)

export default useOnboardingStore
