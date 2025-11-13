import React from 'react'
import { motion } from 'framer-motion'

import type { Citation } from '../../types/message'

import { CitationCard } from './CitationCard'
import { CodeCitationDetail } from './CodeCitationDetail'
import {
  ProjectCitationDetail,
  LearningCitationDetail,
  ErrorPatternCitationDetail,
} from './OtherCitations'

interface CitationPanelProps {
  citations: Citation[]
  variant?: 'compact' | 'detailed' // compact: small cards, detailed: full info
}

/**
 * Citation Panel Component
 * Displays all citations at the bottom of AI response
 * Similar to Perplexity's citation panel
 */
export const CitationPanel: React.FC<CitationPanelProps> = ({
  citations,
  variant = 'detailed',
}) => {
  if (!citations || citations.length === 0) {
    return null
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700"
    >
      {/* Header */}
      <div className="flex items-center gap-2 mb-4">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100">
          📚 참고 자료
        </h3>
        <span className="text-xs text-gray-500 dark:text-gray-400">
          ({citations.length}개)
        </span>
      </div>

      {/* Citations Grid/List */}
      {variant === 'compact' ? (
        // Compact Grid View
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {citations.map((citation, index) => (
            <CitationCard
              key={citation.id}
              citation={citation}
              index={index + 1}
            />
          ))}
        </div>
      ) : (
        // Detailed List View
        <div className="space-y-4">
          {citations.map((citation, index) => {
            switch (citation.type) {
              case 'code':
                return (
                  <CodeCitationDetail
                    key={citation.id}
                    citation={citation}
                    index={index + 1}
                  />
                )
              case 'project':
                return (
                  <ProjectCitationDetail
                    key={citation.id}
                    citation={citation}
                    index={index + 1}
                  />
                )
              case 'learning':
                return (
                  <LearningCitationDetail
                    key={citation.id}
                    citation={citation}
                    index={index + 1}
                  />
                )
              case 'error_pattern':
                return (
                  <ErrorPatternCitationDetail
                    key={citation.id}
                    citation={citation}
                    index={index + 1}
                  />
                )
              default:
                return null
            }
          })}
        </div>
      )}
    </motion.div>
  )
}
