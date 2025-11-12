import React, { useState } from 'react'

import type { ChatStarter } from '../types/agent'

import { StarterCard } from './StarterCard'
import { StarterDetailView } from './StarterDetailView'

interface StarterGridProps {
  starters: ChatStarter[]
  onStarterClick?: (starter: ChatStarter) => void
  onQuestionClick?: (question: string) => void
}

/**
 * Grid layout for chat starter cards (채팅 스타터 그리드)
 * Shows cards in grid view, or detail view when a starter is selected
 */

export const StarterGrid: React.FC<StarterGridProps> = ({
  starters,
  onStarterClick,
  onQuestionClick,
}) => {
  const [selectedStarter, setSelectedStarter] = useState<ChatStarter | null>(
    null,
  )
  const [isAnimating, setIsAnimating] = useState(false)

  const handleStarterClick = (starter: ChatStarter) => {
    setIsAnimating(true)
    setTimeout(() => {
      setSelectedStarter(starter)
      setIsAnimating(false)
      onStarterClick?.(starter)
    }, 150)
  }

  const handleReset = () => {
    setIsAnimating(true)
    setTimeout(() => {
      setSelectedStarter(null)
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
    onQuestionClick?.(question)
    console.log('Question clicked:', question)
  }

  // Show detail view if a starter is selected
  if (selectedStarter) {
    return (
      <div
        className={`
          w-full
          transition-all duration-300 ease-in-out
          ${isAnimating ? 'opacity-0 scale-95' : 'opacity-100 scale-100'}
        `}
      >
        <StarterDetailView
          starter={selectedStarter}
          onReset={handleReset}
          onChange={handleChange}
          onQuestionClick={handleQuestionClick}
        />
      </div>
    )
  }

  // Show grid view
  return (
    <div
      className={`
        w-full
        transition-all duration-300 ease-in-out
        ${isAnimating ? 'opacity-0 scale-95' : 'opacity-100 scale-100'}
      `}
    >
      {/* Title */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
          채팅 스타터
        </h2>
        <p className="text-sm text-gray-600 dark:text-gray-400">
          대화를 시작할 템플릿을 선택하세요
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {starters.map((starter) => (
          <StarterCard
            key={starter.id}
            starter={starter}
            onClick={handleStarterClick}
          />
        ))}
      </div>
    </div>
  )
}
