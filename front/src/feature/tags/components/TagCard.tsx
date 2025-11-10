import React from 'react'
import { MdCheckCircle, MdAdd, MdLocalOffer } from 'react-icons/md'

import type { Tag } from '../types'

interface TagCardProps {
  tag: Tag
  isSelected?: boolean
  onToggle?: (tagId: string) => void
}

const categoryColors = {
  tech: 'from-blue-500 to-cyan-500',
  domain: 'from-purple-500 to-pink-500',
  feature: 'from-orange-500 to-red-500',
}

const categoryLabels = {
  tech: 'Technology',
  domain: 'Domain',
  feature: 'Feature',
}

/**
 * Tag card component for grid display
 */
export const TagCard: React.FC<TagCardProps> = ({
  tag,
  isSelected = false,
  onToggle,
}) => {
  return (
    <div className="flex items-start gap-4 p-4 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg hover:border-blue-400 dark:hover:border-blue-500 transition-all">
      {/* Tag Icon */}
      <div className="flex-shrink-0">
        <div
          className={`w-12 h-12 rounded-lg bg-gradient-to-br ${categoryColors[tag.category]} flex items-center justify-center text-white`}
        >
          <MdLocalOffer className="w-6 h-6" />
        </div>
      </div>

      {/* Tag Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="text-base font-semibold text-gray-900 dark:text-gray-100">
            {tag.name}
          </h3>
          {isSelected && (
            <MdCheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
          )}
        </div>

        <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2 mb-3">
          {tag.description}
        </p>

        {/* Meta Info */}
        <div className="flex items-center gap-3 text-xs text-gray-500 dark:text-gray-400">
          <span className="px-2 py-0.5 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded">
            {categoryLabels[tag.category]}
          </span>
          <span>{tag.projectCount} projects</span>
          {tag.isPopular && (
            <span className="px-2 py-0.5 bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 rounded">
              Popular
            </span>
          )}
        </div>
      </div>

      {/* Select Button */}
      <button
        onClick={() => onToggle?.(tag.id)}
        className={`
          flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center
          transition-colors
          ${
            isSelected
              ? 'bg-green-100 dark:bg-green-900 text-green-600 dark:text-green-400'
              : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 hover:bg-green-100 dark:hover:bg-green-900'
          }
        `}
        aria-label={isSelected ? 'Deselect tag' : 'Select tag'}
      >
        {isSelected ? (
          <MdCheckCircle className="w-5 h-5" />
        ) : (
          <MdAdd className="w-5 h-5" />
        )}
      </button>
    </div>
  )
}
