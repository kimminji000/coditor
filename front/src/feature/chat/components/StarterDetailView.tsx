import React from 'react'
import { MdSwapHoriz, MdCheck } from 'react-icons/md'

import type { ChatStarter } from '../types/agent'

interface StarterDetailViewProps {
  starter: ChatStarter
  onChange?: () => void
  onSelect?: () => void
  onQuestionClick?: (question: string) => void
}

/**
 * Detail view for a chat starter
 * Shows welcome message and suggested questions like TypingMind's YouTube Content Writer example
 */

export const StarterDetailView: React.FC<StarterDetailViewProps> = ({
  starter,
  onChange,
  onSelect,
  onQuestionClick,
}) => {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <div className="flex items-start justify-between mb-8">
        <div className="flex items-center gap-4">
          {/* Large Icon */}
          <div
            className={`
              flex items-center justify-center
              w-20 h-20 rounded-2xl
              ${starter.iconBgColor}
              text-white text-5xl
            `}
          >
            {starter.icon}
          </div>

          {/* Title and Description */}
          <div className="flex flex-col gap-2">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
              {starter.name}
            </h2>
            <p className="text-base text-gray-600 dark:text-gray-400 max-w-2xl">
              {starter.description}
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2">
          <button
            onClick={onSelect}
            className="
              flex items-center gap-2 px-4 py-2
              text-sm font-medium
              text-white
              rounded-lg transition-colors
              shadow-sm hover:shadow-md
            "
            style={{ backgroundColor: starter.color }}
          >
            <MdCheck className="w-4 h-4" />
            <span>Select</span>
          </button>
          <button
            onClick={onChange}
            className="
              flex items-center gap-2 px-4 py-2
              text-sm font-medium
              text-gray-700 dark:text-gray-300
              hover:bg-gray-100 dark:hover:bg-gray-700
              rounded-lg transition-colors
            "
          >
            <MdSwapHoriz className="w-4 h-4" />
            <span>Change</span>
          </button>
        </div>
      </div>

      {/* Welcome Message */}
      <div className="mb-8 p-6 bg-blue-50 dark:bg-blue-900/20 rounded-xl border border-blue-200 dark:border-blue-800">
        <p className="text-base text-gray-800 dark:text-gray-200 leading-relaxed">
          {starter.welcomeMessage}
        </p>
      </div>

      {/* Suggested Questions */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
          추천 질문
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {starter.suggestedQuestions.map((question, index) => (
            <button
              key={index}
              onClick={() => onQuestionClick?.(question)}
              className="
                flex items-start gap-3 p-4
                bg-white dark:bg-gray-800
                border border-gray-200 dark:border-gray-700
                rounded-lg
                hover:border-blue-400 dark:hover:border-blue-500
                hover:shadow-md
                hover:scale-[1.02]
                active:scale-[0.98]
                transition-all duration-200
                text-left
                group
              "
              style={{
                animationDelay: `${index * 50}ms`,
              }}
            >
              {/* Question Number */}
              <span
                className="
                  flex-shrink-0
                  flex items-center justify-center
                  w-6 h-6
                  bg-gray-100 dark:bg-gray-700
                  text-gray-600 dark:text-gray-400
                  text-xs font-semibold
                  rounded
                  group-hover:bg-blue-100 dark:group-hover:bg-blue-900
                  group-hover:text-blue-600 dark:group-hover:text-blue-400
                  transition-colors duration-200
                "
              >
                {index + 1}
              </span>

              {/* Question Text */}
              <span className="text-sm text-gray-700 dark:text-gray-300 group-hover:text-gray-900 dark:group-hover:text-gray-100 transition-colors duration-200">
                {question}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Capabilities Tags */}
      {starter.capabilities && starter.capabilities.length > 0 && (
        <div className="mt-6 flex flex-wrap gap-2">
          {starter.capabilities.map((capability) => (
            <span
              key={capability}
              className="
                px-3 py-1.5 text-xs font-medium
                bg-gray-100 dark:bg-gray-700
                text-gray-700 dark:text-gray-300
                rounded-full
              "
            >
              {capability}
            </span>
          ))}
        </div>
      )}
    </div>
  )
}
