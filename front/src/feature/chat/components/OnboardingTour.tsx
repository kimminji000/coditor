import React, { useEffect, useRef, useState } from 'react'
import { MdArrowBack, MdArrowForward, MdClose, MdCheckCircle } from 'react-icons/md'

/**
 * Onboarding Tour component (온보딩 투어)
 * Interactive tour with spotlight effect highlighting different parts of the UI
 */

export interface TourStep {
  id: string
  title: string
  description: string
  targetSelector: string // CSS selector for the element to highlight
  position?: 'top' | 'bottom' | 'left' | 'right' | 'center' // Position of tooltip relative to target
}

interface OnboardingTourProps {
  steps: TourStep[]
  isOpen: boolean
  onClose: () => void
  onComplete?: () => void
  resetOnOpen?: boolean // 투어가 열릴 때마다 초기화할지 여부
}

export const OnboardingTour: React.FC<OnboardingTourProps> = ({
  steps,
  isOpen,
  onClose,
  onComplete,
  resetOnOpen = false,
}) => {
  const [currentStep, setCurrentStep] = useState(0)
  const [targetRect, setTargetRect] = useState<DOMRect | null>(null)
  const tooltipRef = useRef<HTMLDivElement>(null)

  // 투어가 열릴 때마다 첫 번째 단계로 초기화
  useEffect(() => {
    if (isOpen && resetOnOpen) {
      setCurrentStep(0)
    }
  }, [isOpen, resetOnOpen])

  // Update target element position when step changes
  useEffect(() => {
    if (!isOpen || currentStep >= steps.length) return

    const updateTargetPosition = () => {
      const targetElement = document.querySelector(steps[currentStep].targetSelector)
      if (targetElement) {
        const rect = targetElement.getBoundingClientRect()
        setTargetRect(rect)
      } else {
        // If target not found, try after a short delay
        setTimeout(updateTargetPosition, 100)
      }
    }

    updateTargetPosition()
    window.addEventListener('resize', updateTargetPosition)
    window.addEventListener('scroll', updateTargetPosition, true)

    return () => {
      window.removeEventListener('resize', updateTargetPosition)
      window.removeEventListener('scroll', updateTargetPosition, true)
    }
  }, [isOpen, currentStep, steps])

  // Scroll to target element
  useEffect(() => {
    if (!isOpen || currentStep >= steps.length || !targetRect) return

    const targetElement = document.querySelector(steps[currentStep].targetSelector)
    if (targetElement) {
      targetElement.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
        inline: 'center',
      })
    }
  }, [currentStep, steps, isOpen, targetRect])

  if (!isOpen || currentStep >= steps.length) return null

  const currentStepData = steps[currentStep]
  const isFirstStep = currentStep === 0
  const isLastStep = currentStep === steps.length - 1

  const handleNext = () => {
    if (isLastStep) {
      onComplete?.()
      onClose()
    } else {
      setCurrentStep((prev) => prev + 1)
    }
  }

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1)
    }
  }

  const handleSkip = () => {
    onClose()
  }

  // Calculate tooltip position
  const getTooltipPosition = () => {
    if (!targetRect) return { top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }

    const position = currentStepData.position || 'bottom'
    const padding = 20
    const tooltipWidth = 400
    const tooltipHeight = 200

    switch (position) {
      case 'top':
        return {
          top: `${targetRect.top - tooltipHeight - padding}px`,
          left: `${targetRect.left + targetRect.width / 2}px`,
          transform: 'translateX(-50%)',
        }
      case 'bottom':
        return {
          top: `${targetRect.bottom + padding}px`,
          left: `${targetRect.left + targetRect.width / 2}px`,
          transform: 'translateX(-50%)',
        }
      case 'left':
        return {
          top: `${targetRect.top + targetRect.height / 2}px`,
          left: `${targetRect.left - tooltipWidth - padding}px`,
          transform: 'translateY(-50%)',
        }
      case 'right':
        return {
          top: `${targetRect.top + targetRect.height / 2}px`,
          left: `${targetRect.right + padding}px`,
          transform: 'translateY(-50%)',
        }
      case 'center':
      default:
        return {
          top: `${targetRect.top + targetRect.height / 2}px`,
          left: `${targetRect.left + targetRect.width / 2}px`,
          transform: 'translate(-50%, -50%)',
        }
    }
  }

  // Create mask ID for spotlight effect
  const maskId = `spotlight-mask-${currentStep}`

  return (
    <div className="fixed inset-0 z-[100]">
      {/* Overlay with spotlight effect using SVG mask */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none">
        <defs>
          <mask id={maskId}>
            {/* Black = visible (overlay), White = transparent (target) */}
            <rect width="100%" height="100%" fill="black" />
            {targetRect && (
              <rect
                x={targetRect.left - 8}
                y={targetRect.top - 8}
                width={targetRect.width + 16}
                height={targetRect.height + 16}
                rx="8"
                fill="white"
              />
            )}
          </mask>
        </defs>
        <rect
          width="100%"
          height="100%"
          fill="black"
          opacity="0.6"
          mask={`url(#${maskId})`}
          className="pointer-events-auto"
        />
      </svg>

      {/* Highlight border around target */}
      {targetRect && (
        <div
          className="absolute pointer-events-none border-2 border-blue-500 rounded-lg shadow-[0_0_0_4px_rgba(59,130,246,0.3)] animate-pulse"
          style={{
            left: `${targetRect.left - 8}px`,
            top: `${targetRect.top - 8}px`,
            width: `${targetRect.width + 16}px`,
            height: `${targetRect.height + 16}px`,
          }}
        />
      )}

      {/* Tooltip */}
      {targetRect && (
        <div
          ref={tooltipRef}
          className="absolute bg-white dark:bg-gray-800 rounded-xl shadow-2xl p-6 max-w-md z-[101] pointer-events-auto"
          style={getTooltipPosition()}
        >
          {/* Step indicator */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="flex items-center justify-center w-8 h-8 rounded-full bg-blue-500 text-white text-sm font-semibold">
                {currentStep + 1}
              </div>
              <span className="text-xs text-gray-500 dark:text-gray-400">
                {currentStep + 1} / {steps.length}
              </span>
            </div>
            <button
              onClick={handleSkip}
              className="p-1.5 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
              aria-label="건너뛰기"
            >
              <MdClose className="w-5 h-5" />
            </button>
          </div>

          {/* Content */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">
              {currentStepData.title}
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
              {currentStepData.description}
            </p>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-between gap-3">
            <button
              onClick={handlePrevious}
              disabled={isFirstStep}
              className="
                flex items-center gap-2 px-4 py-2
                text-sm font-medium
                text-gray-700 dark:text-gray-300
                bg-gray-100 dark:bg-gray-700
                hover:bg-gray-200 dark:hover:bg-gray-600
                rounded-lg
                transition-colors
                disabled:opacity-50 disabled:cursor-not-allowed
              "
            >
              <MdArrowBack className="w-4 h-4" />
              <span>이전</span>
            </button>

            <div className="flex items-center gap-2">
              {steps.map((_, index) => (
                <div
                  key={index}
                  className={`w-2 h-2 rounded-full transition-all ${
                    index === currentStep
                      ? 'bg-blue-500 w-6'
                      : 'bg-gray-300 dark:bg-gray-600'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={handleNext}
              className="
                flex items-center gap-2 px-4 py-2
                text-sm font-medium
                text-white
                bg-blue-500 hover:bg-blue-600
                rounded-lg
                transition-colors
              "
            >
              {isLastStep ? (
                <>
                  <MdCheckCircle className="w-4 h-4" />
                  <span>완료</span>
                </>
              ) : (
                <>
                  <span>다음</span>
                  <MdArrowForward className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

