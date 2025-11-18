import React, { useRef, useEffect, useState } from 'react'
import { MdClose } from 'react-icons/md'

import type { ChatStarter } from '../types/agent'

import { StarterCard } from './StarterCard'
import { StarterDetailView } from './StarterDetailView'

interface StarterDropdownProps {
  starters: ChatStarter[]
  isOpen: boolean
  onClose: () => void
  onStarterClick: (starter: ChatStarter) => void
  onQuestionClick?: (question: string) => void
}

/**
 * Starter Dropdown component (채팅 스타터 드롭다운)
 * Shows chat starters in a dropdown/popover when + button is clicked
 * Supports detail view when a starter is selected
 */

export const StarterDropdown: React.FC<StarterDropdownProps> = ({
  starters,
  isOpen,
  onClose,
  onStarterClick,
  onQuestionClick,
}) => {
  const dropdownRef = useRef<HTMLDivElement>(null)
  const [selectedStarter, setSelectedStarter] = useState<ChatStarter | null>(
    null,
  )
  const [isAnimating, setIsAnimating] = useState(false)

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        onClose()
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside)
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [isOpen, onClose])

  // Reset selected starter when dropdown closes
  useEffect(() => {
    if (!isOpen) {
      setSelectedStarter(null)
      setIsAnimating(false)
    }
  }, [isOpen])

  if (!isOpen) return null

  const handleStarterClick = (starter: ChatStarter) => {
    // 카드 클릭 시 바로 대화 시작
    onStarterClick(starter)
    onClose()
  }

  const handleDetailClick = (starter: ChatStarter) => {
    // 물음표 아이콘 클릭 시 상세 화면으로 이동
    setIsAnimating(true)
    setTimeout(() => {
      setSelectedStarter(starter)
      setIsAnimating(false)
    }, 150)
  }

  const handleChange = () => {
    setIsAnimating(true)
    setTimeout(() => {
      setSelectedStarter(null)
      setIsAnimating(false)
    }, 150)
  }

  const handleQuestionClick = (question: string) => {
    if (selectedStarter) {
      onStarterClick(selectedStarter)
      onQuestionClick?.(question)
      onClose()
    }
  }

  return (
    <>
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/20 dark:bg-black/40 z-40" />

      {/* Dropdown */}
      <div
        ref={dropdownRef}
        className="
          fixed bottom-24 left-1/2 -translate-x-1/2
          w-full max-w-4xl
          bg-white dark:bg-gray-800
          border border-gray-200 dark:border-gray-700
          rounded-2xl shadow-2xl
          z-50
          max-h-[70vh] overflow-y-auto
          transform transition-all duration-200 ease-out
          opacity-100 translate-y-0
        "
      >
        {/* Header */}
        <div className="sticky top-0 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-6 py-4 flex items-center justify-between z-10">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
              {selectedStarter ? selectedStarter.name : '채팅 스타터 선택'}
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
              {selectedStarter
                ? '추천 질문을 선택하거나 직접 대화를 시작하세요'
                : '대화를 시작할 템플릿을 선택하세요'}
            </p>
          </div>
          <button
            onClick={onClose}
            className="
              p-2 rounded-lg
              text-gray-500 dark:text-gray-400
              hover:bg-gray-100 dark:hover:bg-gray-700
              transition-colors
            "
            aria-label="Close"
          >
            <MdClose className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          <div
            className={`
              transition-all duration-300 ease-in-out
              ${isAnimating ? 'opacity-0 scale-95' : 'opacity-100 scale-100'}
            `}
          >
            {selectedStarter ? (
              <StarterDetailView
                starter={selectedStarter}
                onChange={handleChange}
                onSelect={() => {
                  if (selectedStarter) {
                    handleStarterClick(selectedStarter)
                  }
                }}
                onQuestionClick={handleQuestionClick}
              />
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {starters.map((starter) => (
                  <StarterCard
                    key={starter.id}
                    starter={starter}
                    onClick={handleStarterClick}
                    onDetailClick={handleDetailClick}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  )
}

