import React, { useEffect, useCallback } from 'react'
import { AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Button } from '@components/common'
import { OnboardingSlide } from '@components/onboarding/OnboardingSlide'
import { ProgressIndicator } from '@components/onboarding/ProgressIndicator'
import { useOnboardingStore } from '@stores/onboardingStore'
import { ONBOARDING_SLIDES } from '@constants/onboarding'

/**
 * OnboardingPage Component
 * Full onboarding flow with navigation, keyboard controls, and animations
 */
export const OnboardingPage: React.FC = () => {
  const {
    currentSlide,
    totalSlides,
    setCurrentSlide,
    nextSlide,
    previousSlide,
    isFirstSlide,
    isLastSlide,
    completeOnboarding,
  } = useOnboardingStore()

  const currentSlideData = ONBOARDING_SLIDES[currentSlide]

  /**
   * Handle keyboard navigation
   */
  const handleKeyDown = useCallback(
    (event: KeyboardEvent) => {
      if (event.key === 'ArrowLeft' && !isFirstSlide()) {
        previousSlide()
      } else if (event.key === 'ArrowRight' && !isLastSlide()) {
        nextSlide()
      } else if (event.key === 'Enter' && isLastSlide()) {
        handleComplete()
      }
    },
    [isFirstSlide, isLastSlide, nextSlide, previousSlide]
  )

  /**
   * Handle swipe gestures
   */
  const handleSwipe = useCallback(
    (direction: 'left' | 'right') => {
      if (direction === 'left' && !isLastSlide()) {
        nextSlide()
      } else if (direction === 'right' && !isFirstSlide()) {
        previousSlide()
      }
    },
    [isFirstSlide, isLastSlide, nextSlide, previousSlide]
  )

  /**
   * Handle onboarding completion
   */
  const handleComplete = () => {
    completeOnboarding()
    // Navigate to main app (you can integrate React Router here)
    window.location.href = '/'
  }

  /**
   * Set up keyboard event listeners
   */
  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [handleKeyDown])

  /**
   * Touch event handling for swipe gestures
   */
  useEffect(() => {
    let touchStartX = 0
    let touchEndX = 0

    const handleTouchStart = (e: TouchEvent) => {
      touchStartX = e.changedTouches[0].screenX
    }

    const handleTouchEnd = (e: TouchEvent) => {
      touchEndX = e.changedTouches[0].screenX
      const swipeThreshold = 50

      if (touchStartX - touchEndX > swipeThreshold) {
        // Swipe left
        handleSwipe('left')
      } else if (touchEndX - touchStartX > swipeThreshold) {
        // Swipe right
        handleSwipe('right')
      }
    }

    window.addEventListener('touchstart', handleTouchStart)
    window.addEventListener('touchend', handleTouchEnd)

    return () => {
      window.removeEventListener('touchstart', handleTouchStart)
      window.removeEventListener('touchend', handleTouchEnd)
    }
  }, [handleSwipe])

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-secondary-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="container mx-auto px-4 py-8 md:py-12">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">
            SSArchive에 오신 것을 환영합니다
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            SSAFY 프로젝트 아카이빙의 새로운 기준
          </p>
        </div>

        {/* Progress Indicator */}
        <div className="mb-12">
          <ProgressIndicator
            total={totalSlides}
            current={currentSlide}
            onDotClick={setCurrentSlide}
          />
        </div>

        {/* Slide Container */}
        <div className="relative">
          <AnimatePresence mode="wait">
            <OnboardingSlide
              key={currentSlide}
              slide={currentSlideData}
            />
          </AnimatePresence>
        </div>

        {/* Navigation */}
        <div className="mt-12 flex items-center justify-between gap-4">
          {/* Previous Button */}
          <Button
            variant="outline"
            size="lg"
            onClick={previousSlide}
            disabled={isFirstSlide()}
            className="flex-shrink-0"
          >
            <ChevronLeft className="w-5 h-5 mr-2" />
            이전
          </Button>

          {/* Slide Counter */}
          <div className="text-center text-sm text-gray-600 dark:text-gray-400">
            <span className="font-medium text-primary-600 dark:text-primary-400">
              {currentSlide + 1}
            </span>
            <span className="mx-1">/</span>
            <span>{totalSlides}</span>
          </div>

          {/* Next/Complete Button */}
          {isLastSlide() ? (
            <Button
              variant="primary"
              size="lg"
              onClick={handleComplete}
              className="flex-shrink-0"
            >
              시작하기
              <ChevronRight className="w-5 h-5 ml-2" />
            </Button>
          ) : (
            <Button
              variant="primary"
              size="lg"
              onClick={nextSlide}
              className="flex-shrink-0"
            >
              다음
              <ChevronRight className="w-5 h-5 ml-2" />
            </Button>
          )}
        </div>

        {/* Skip Button */}
        <div className="mt-8 text-center">
          <button
            onClick={handleComplete}
            className="text-sm text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 transition-colors"
          >
            건너뛰기
          </button>
        </div>

        {/* Keyboard Hints */}
        <div className="mt-16 text-center text-xs text-gray-400 dark:text-gray-600">
          <p>키보드: ← → 화살표로 이동 | Enter로 시작하기</p>
        </div>
      </div>
    </div>
  )
}

export default OnboardingPage
