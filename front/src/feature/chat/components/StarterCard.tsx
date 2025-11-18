import React from 'react'
import { MdHelpOutline } from 'react-icons/md'

import type { ChatStarter } from '../types/agent'

interface StarterCardProps {
  starter: ChatStarter
  onClick?: (starter: ChatStarter) => void
  onDetailClick?: (starter: ChatStarter) => void
}

/**
 * Chat Starter card component (채팅 스타터 카드)
 * Displays conversation template card with dialogue type badge and benefits
 * Card click: Start chat immediately
 * Question mark icon click: Show detail view
 */

export const StarterCard: React.FC<StarterCardProps> = ({
  starter,
  onClick,
  onDetailClick,
}) => {
  const handleCardClick = (e: React.MouseEvent) => {
    e.stopPropagation()
    onClick?.(starter)
  }

  const handleDetailClick = (e: React.MouseEvent) => {
    e.stopPropagation()
    onDetailClick?.(starter)
  }

  return (
    <div
      className="
        relative
        flex flex-col gap-3 p-5
        bg-white dark:bg-gray-800
        border border-gray-200 dark:border-gray-700
        rounded-xl
        hover:border-blue-400 dark:hover:border-blue-500
        hover:shadow-lg
        transition-all duration-200
        group
      "
    >
      {/* Question Mark Icon - Detail View Button */}
      <button
        onClick={handleDetailClick}
        className="
          absolute top-3 right-3
          flex items-center justify-center
          w-8 h-8 rounded-lg
          bg-white dark:bg-gray-700
          border border-gray-200 dark:border-gray-600
          text-gray-500 dark:text-gray-400
          hover:text-blue-600 dark:hover:text-blue-400
          hover:bg-blue-50 dark:hover:bg-blue-900/20
          hover:border-blue-300 dark:hover:border-blue-700
          shadow-sm hover:shadow-md
          transition-all duration-200
          z-20
        "
        aria-label="Show details"
        title="상세 정보 보기"
      >
        <MdHelpOutline className="w-4 h-4" />
      </button>

      {/* Main Card Content - Click to Start Chat */}
      <button
        onClick={handleCardClick}
        className="
          flex flex-col gap-3
          text-left
          w-full
          hover:scale-[1.02]
        active:scale-[0.98]
        transition-transform duration-200
        "
      >
        {/* Icon */}
        <div className="flex items-start gap-2">
          <div
            className={`
          flex items-center justify-center
          w-12 h-12 rounded-lg
          ${starter.iconBgColor}
          text-white text-2xl
          group-hover:scale-105
          transition-transform duration-200
        `}
          >
            {starter.icon}
          </div>
        </div>

      {/* Content */}
      <div className="flex flex-col gap-1.5">
        <h3 className="text-base font-semibold text-gray-900 dark:text-gray-100 line-clamp-1">
          {starter.name}
        </h3>
        <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
          {starter.description}
        </p>
      </div>
      </button>
    </div>
  )
}
