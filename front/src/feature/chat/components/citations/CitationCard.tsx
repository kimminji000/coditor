import { motion } from 'framer-motion'
import React from 'react'
import {
  MdCode,
  MdFolder,
  MdSchool,
  MdBugReport,
  MdOpenInNew,
} from 'react-icons/md'

import type { Citation } from '../../types/message'

interface CitationCardProps {
  citation: Citation
  index: number // Citation number [1], [2], etc.
  onCitationClick?: (citation: Citation) => void
}

/**
 * Base Citation Card Component
 * Displays citation with type-specific styling and icon
 */
export const CitationCard: React.FC<CitationCardProps> = ({
  citation,
  index,
  onCitationClick,
}) => {
  // Type-specific styling
  const getTypeStyles = () => {
    switch (citation.type) {
      case 'code':
        return {
          icon: <MdCode className="w-5 h-5" />,
          bg: 'bg-blue-50 dark:bg-blue-900/20',
          border: 'border-blue-200 dark:border-blue-800',
          text: 'text-blue-700 dark:text-blue-300',
          badge: 'bg-blue-600 dark:bg-blue-500',
        }
      case 'project':
        return {
          icon: <MdFolder className="w-5 h-5" />,
          bg: 'bg-purple-50 dark:bg-purple-900/20',
          border: 'border-purple-200 dark:border-purple-800',
          text: 'text-purple-700 dark:text-purple-300',
          badge: 'bg-purple-600 dark:bg-purple-500',
        }
      case 'learning':
        return {
          icon: <MdSchool className="w-5 h-5" />,
          bg: 'bg-green-50 dark:bg-green-900/20',
          border: 'border-green-200 dark:border-green-800',
          text: 'text-green-700 dark:text-green-300',
          badge: 'bg-green-600 dark:bg-green-500',
        }
      case 'error_pattern':
        return {
          icon: <MdBugReport className="w-5 h-5" />,
          bg: 'bg-red-50 dark:bg-red-900/20',
          border: 'border-red-200 dark:border-red-800',
          text: 'text-red-700 dark:text-red-300',
          badge: 'bg-red-600 dark:bg-red-500',
        }
    }
  }

  const styles = getTypeStyles()

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      onClick={() => onCitationClick?.(citation)}
      className={`
        relative p-4 rounded-lg border ${styles.bg} ${styles.border}
        cursor-pointer hover:shadow-md transition-all duration-200
        group
      `}
    >
      {/* Citation Number Badge */}
      <div
        className={`
          absolute -top-2 -left-2 w-6 h-6 rounded-full ${styles.badge}
          flex items-center justify-center text-white text-xs font-bold
          shadow-sm
        `}
      >
        {index}
      </div>

      {/* Content */}
      <div className="flex items-start gap-3">
        {/* Icon */}
        <div className={`flex-shrink-0 ${styles.text} mt-0.5`}>
          {styles.icon}
        </div>

        {/* Text Content */}
        <div className="flex-1 min-w-0">
          <h4
            className={`text-sm font-semibold ${styles.text} truncate group-hover:underline`}
          >
            {citation.title}
          </h4>
          {citation.description && (
            <p className="text-xs text-gray-600 dark:text-gray-400 mt-1 line-clamp-2">
              {citation.description}
            </p>
          )}
        </div>

        {/* External Link Icon */}
        <div
          className={`flex-shrink-0 ${styles.text} opacity-0 group-hover:opacity-100 transition-opacity`}
        >
          <MdOpenInNew className="w-4 h-4" />
        </div>
      </div>
    </motion.div>
  )
}
