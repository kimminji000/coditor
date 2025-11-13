import { motion } from 'framer-motion'
import React from 'react'
import { MdOpenInNew, MdFolder, MdSchool, MdBugReport } from 'react-icons/md'

import type {
  ProjectCitation,
  LearningCitation,
  ErrorPatternCitation,
} from '../../types/message'

/**
 * Project Citation Detail Component
 * Shows project information with tech stack and related files
 */
export const ProjectCitationDetail: React.FC<{
  citation: ProjectCitation
  index: number
}> = ({ citation, index }) => {
  const handleOpenProject = () => {
    if (citation.projectUrl) {
      window.open(citation.projectUrl, '_blank', 'noopener,noreferrer')
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      className="bg-purple-50 dark:bg-purple-900/20 border border-purple-200 dark:border-purple-800 rounded-lg overflow-hidden"
    >
      {/* Header */}
      <div className="p-4 bg-gradient-to-r from-purple-100 to-pink-100 dark:from-purple-900/40 dark:to-pink-900/40">
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-purple-600 text-white text-xs font-bold">
                {index}
              </span>
              <MdFolder className="w-5 h-5 text-purple-700 dark:text-purple-300" />
              <h4 className="text-sm font-semibold text-gray-900 dark:text-gray-100">
                {citation.projectName}
              </h4>
            </div>
            {citation.description && (
              <p className="text-sm text-gray-700 dark:text-gray-300 mb-3">
                {citation.description}
              </p>
            )}
          </div>
          {citation.projectUrl && (
            <button
              onClick={handleOpenProject}
              className="p-2 hover:bg-purple-200 dark:hover:bg-purple-800 rounded transition-colors"
              aria-label="Open project"
            >
              <MdOpenInNew className="w-4 h-4 text-purple-700 dark:text-purple-300" />
            </button>
          )}
        </div>

        {/* Tech Stack */}
        {citation.techStack && citation.techStack.length > 0 && (
          <div className="mt-3">
            <div className="text-xs font-medium text-gray-600 dark:text-gray-400 mb-2">
              기술 스택
            </div>
            <div className="flex flex-wrap gap-2">
              {citation.techStack.map((tech, i) => (
                <span
                  key={i}
                  className="px-2 py-1 bg-white dark:bg-gray-800 text-purple-700 dark:text-purple-300 text-xs font-medium rounded border border-purple-300 dark:border-purple-700"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Related Files */}
        {citation.relatedFiles && citation.relatedFiles.length > 0 && (
          <div className="mt-3">
            <div className="text-xs font-medium text-gray-600 dark:text-gray-400 mb-2">
              관련 파일
            </div>
            <div className="space-y-1">
              {citation.relatedFiles.slice(0, 3).map((file, i) => (
                <code
                  key={i}
                  className="block text-xs font-mono text-gray-700 dark:text-gray-300 truncate"
                >
                  📄 {file}
                </code>
              ))}
              {citation.relatedFiles.length > 3 && (
                <span className="text-xs text-gray-500 dark:text-gray-400">
                  +{citation.relatedFiles.length - 3} more files
                </span>
              )}
            </div>
          </div>
        )}

        {/* Created Date */}
        <div className="mt-3 text-xs text-gray-500 dark:text-gray-400">
          생성일: {new Date(citation.createdAt).toLocaleDateString('ko-KR')}
        </div>
      </div>
    </motion.div>
  )
}

/**
 * Learning Citation Detail Component
 * Shows past learning history and TIL references
 */
export const LearningCitationDetail: React.FC<{
  citation: LearningCitation
  index: number
}> = ({ citation, index }) => {
  const handleOpenTIL = () => {
    if (citation.tilUrl) {
      window.open(citation.tilUrl, '_blank', 'noopener,noreferrer')
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg overflow-hidden"
    >
      {/* Header */}
      <div className="p-4 bg-gradient-to-r from-green-100 to-teal-100 dark:from-green-900/40 dark:to-teal-900/40">
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-green-600 text-white text-xs font-bold">
                {index}
              </span>
              <MdSchool className="w-5 h-5 text-green-700 dark:text-green-300" />
              <h4 className="text-sm font-semibold text-gray-900 dark:text-gray-100">
                {citation.topic}
              </h4>
            </div>
            <p className="text-sm text-gray-700 dark:text-gray-300 mb-3">
              {citation.summary}
            </p>
          </div>
          {citation.tilUrl && (
            <button
              onClick={handleOpenTIL}
              className="p-2 hover:bg-green-200 dark:hover:bg-green-800 rounded transition-colors"
              aria-label="Open TIL"
            >
              <MdOpenInNew className="w-4 h-4 text-green-700 dark:text-green-300" />
            </button>
          )}
        </div>

        {/* Related Concepts */}
        {citation.relatedConcepts && citation.relatedConcepts.length > 0 && (
          <div className="mt-3">
            <div className="text-xs font-medium text-gray-600 dark:text-gray-400 mb-2">
              관련 개념
            </div>
            <div className="flex flex-wrap gap-2">
              {citation.relatedConcepts.map((concept, i) => (
                <span
                  key={i}
                  className="px-2 py-1 bg-white dark:bg-gray-800 text-green-700 dark:text-green-300 text-xs font-medium rounded border border-green-300 dark:border-green-700"
                >
                  {concept}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Completed Date */}
        <div className="mt-3 text-xs text-gray-500 dark:text-gray-400">
          학습 완료:{' '}
          {new Date(citation.completedAt).toLocaleDateString('ko-KR')}
        </div>
      </div>
    </motion.div>
  )
}

/**
 * Error Pattern Citation Detail Component
 * Shows past troubleshooting history and solutions
 */
export const ErrorPatternCitationDetail: React.FC<{
  citation: ErrorPatternCitation
  index: number
}> = ({ citation, index }) => {
  const handleOpenLog = () => {
    if (citation.troubleshootingLogUrl) {
      window.open(
        citation.troubleshootingLogUrl,
        '_blank',
        'noopener,noreferrer',
      )
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg overflow-hidden"
    >
      {/* Header */}
      <div className="p-4 bg-gradient-to-r from-red-100 to-orange-100 dark:from-red-900/40 dark:to-orange-900/40">
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-red-600 text-white text-xs font-bold">
                {index}
              </span>
              <MdBugReport className="w-5 h-5 text-red-700 dark:text-red-300" />
              <h4 className="text-sm font-semibold text-gray-900 dark:text-gray-100">
                {citation.errorType}
              </h4>
            </div>
            {citation.description && (
              <p className="text-sm text-gray-700 dark:text-gray-300 mb-3">
                {citation.description}
              </p>
            )}
          </div>
          {citation.troubleshootingLogUrl && (
            <button
              onClick={handleOpenLog}
              className="p-2 hover:bg-red-200 dark:hover:bg-red-800 rounded transition-colors"
              aria-label="Open log"
            >
              <MdOpenInNew className="w-4 h-4 text-red-700 dark:text-red-300" />
            </button>
          )}
        </div>

        {/* Solution */}
        <div className="mt-3 p-3 bg-white dark:bg-gray-800 rounded border border-red-200 dark:border-red-800">
          <div className="text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">
            해결 방법
          </div>
          <p className="text-sm text-gray-700 dark:text-gray-300">
            {citation.solution}
          </p>
        </div>

        {/* Prevention Tips */}
        {citation.preventionTips && citation.preventionTips.length > 0 && (
          <div className="mt-3">
            <div className="text-xs font-medium text-gray-600 dark:text-gray-400 mb-2">
              재발 방지 팁
            </div>
            <ul className="space-y-1">
              {citation.preventionTips.map((tip, i) => (
                <li
                  key={i}
                  className="text-xs text-gray-700 dark:text-gray-300 flex items-start gap-2"
                >
                  <span className="text-red-600 dark:text-red-400">•</span>
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Resolved Date */}
        <div className="mt-3 text-xs text-gray-500 dark:text-gray-400">
          해결일: {new Date(citation.resolvedAt).toLocaleDateString('ko-KR')}
        </div>
      </div>
    </motion.div>
  )
}
