import React from 'react'
import { motion } from 'framer-motion'

interface ThinkingIndicatorProps {
  message?: string
  variant?: 'dots' | 'pulse' | 'typing'
}

/**
 * ThinkingIndicator Component
 * Shows animated indicator while AI is processing response
 * Provides visual feedback to improve perceived performance
 */
export const ThinkingIndicator: React.FC<ThinkingIndicatorProps> = ({
  message = 'AI가 답변을 생성하고 있습니다...',
  variant = 'typing',
}) => {
  if (variant === 'dots') {
    return (
      <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400">
        <span className="text-sm">{message}</span>
        <div className="flex gap-1">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className="w-2 h-2 bg-blue-500 rounded-full"
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.5, 1, 0.5],
              }}
              transition={{
                duration: 1,
                repeat: Infinity,
                delay: i * 0.2,
              }}
            />
          ))}
        </div>
      </div>
    )
  }

  if (variant === 'pulse') {
    return (
      <div className="flex items-center gap-3">
        <motion.div
          className="w-4 h-4 bg-gradient-to-br from-purple-600 to-pink-600 rounded-full"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.7, 1, 0.7],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
          }}
        />
        <span className="text-sm text-gray-600 dark:text-gray-400">
          {message}
        </span>
      </div>
    )
  }

  // Default: typing variant
  return (
    <div className="flex items-center gap-3 px-6 py-4 bg-white dark:bg-gray-800 rounded-2xl rounded-tl-none shadow-md border border-gray-200 dark:border-gray-700 max-w-xs">
      <div className="flex gap-1.5">
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            className="w-2.5 h-2.5 bg-gray-400 dark:bg-gray-500 rounded-full"
            animate={{
              y: [0, -8, 0],
            }}
            transition={{
              duration: 0.6,
              repeat: Infinity,
              delay: i * 0.15,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>
      <span className="text-sm text-gray-500 dark:text-gray-400">
        생각 중...
      </span>
    </div>
  )
}

/**
 * ThinkingMessage Component
 * Full message bubble with thinking animation
 * Matches ChatMessage styling for consistency
 */
export const ThinkingMessage: React.FC = () => {
  return (
    <div className="flex gap-4 flex-row">
      {/* AI Avatar */}
      <div className="flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center bg-gradient-to-br from-purple-600 to-pink-600 text-white shadow-md">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
        >
          <svg
            className="w-6 h-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
            />
          </svg>
        </motion.div>
      </div>

      {/* Thinking Indicator */}
      <div className="flex-1 max-w-4xl">
        <ThinkingIndicator variant="typing" />
      </div>
    </div>
  )
}
