import { motion } from 'framer-motion'
import React, { useState } from 'react'
import { MdExpandMore, MdContentCopy, MdOpenInNew } from 'react-icons/md'

import type { CodeCitation } from '../../types/message'

interface CodeCitationDetailProps {
  citation: CodeCitation
  index: number
}

/**
 * Code Citation Detail Component
 * Displays code snippet with syntax highlighting and GitHub link
 * Expandable to show full code context
 */
export const CodeCitationDetail: React.FC<CodeCitationDetailProps> = ({
  citation,
  index,
}) => {
  const [isExpanded, setIsExpanded] = useState(false)
  const [copied, setCopied] = useState(false)

  const handleCopyCode = async () => {
    await navigator.clipboard.writeText(citation.codeSnippet)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleOpenGitHub = () => {
    window.open(citation.githubUrl, '_blank', 'noopener,noreferrer')
  }

  // Get language-specific styling
  const getLanguageColor = (lang?: string) => {
    switch (lang?.toLowerCase()) {
      case 'typescript':
      case 'tsx':
        return 'text-blue-600 dark:text-blue-400'
      case 'javascript':
      case 'jsx':
        return 'text-yellow-600 dark:text-yellow-400'
      case 'python':
        return 'text-green-600 dark:text-green-400'
      case 'java':
        return 'text-red-600 dark:text-red-400'
      default:
        return 'text-gray-600 dark:text-gray-400'
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg overflow-hidden"
    >
      {/* Header */}
      <div className="p-4 bg-gradient-to-r from-blue-100 to-indigo-100 dark:from-blue-900/40 dark:to-indigo-900/40">
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1">
            {/* Citation Number & File Path */}
            <div className="flex items-center gap-2 mb-2">
              <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-blue-600 text-white text-xs font-bold">
                {index}
              </span>
              <code className="text-sm font-mono text-blue-900 dark:text-blue-100">
                {citation.filePath}
              </code>
            </div>

            {/* Title */}
            <h4 className="text-sm font-semibold text-gray-900 dark:text-gray-100 mb-1">
              {citation.title}
            </h4>

            {/* Metadata */}
            <div className="flex items-center gap-3 text-xs text-gray-600 dark:text-gray-400">
              <span className="flex items-center gap-1">
                📦 {citation.repo}
              </span>
              <span className="flex items-center gap-1">
                🌿 {citation.branch}
              </span>
              <span className="flex items-center gap-1">
                📍 {citation.startLine}-{citation.endLine}
              </span>
              {citation.language && (
                <span
                  className={`font-semibold ${getLanguageColor(citation.language)}`}
                >
                  {citation.language.toUpperCase()}
                </span>
              )}
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <button
              onClick={handleCopyCode}
              className="p-2 hover:bg-blue-200 dark:hover:bg-blue-800 rounded transition-colors"
              aria-label="Copy code"
            >
              {copied ? (
                <span className="text-xs text-green-600 dark:text-green-400 font-medium">
                  ✓ Copied
                </span>
              ) : (
                <MdContentCopy className="w-4 h-4 text-blue-700 dark:text-blue-300" />
              )}
            </button>
            <button
              onClick={handleOpenGitHub}
              className="p-2 hover:bg-blue-200 dark:hover:bg-blue-800 rounded transition-colors"
              aria-label="Open in GitHub"
            >
              <MdOpenInNew className="w-4 h-4 text-blue-700 dark:text-blue-300" />
            </button>
          </div>
        </div>
      </div>

      {/* Code Preview */}
      <div className="relative">
        {/* Collapsed Code Preview */}
        <div
          className={`${isExpanded ? 'max-h-none' : 'max-h-32'} overflow-hidden relative`}
        >
          <pre className="p-4 text-xs font-mono bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 overflow-x-auto">
            <code>{citation.codeSnippet}</code>
          </pre>
          {!isExpanded && citation.codeSnippet.split('\n').length > 8 && (
            <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-gray-50 dark:from-gray-900 to-transparent pointer-events-none" />
          )}
        </div>

        {/* Expand Button */}
        {citation.codeSnippet.split('\n').length > 8 && (
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="w-full py-2 bg-blue-100 dark:bg-blue-900/30 hover:bg-blue-200 dark:hover:bg-blue-900/50 transition-colors flex items-center justify-center gap-2 text-sm text-blue-700 dark:text-blue-300 font-medium"
          >
            <span>{isExpanded ? '접기' : '전체 코드 보기'}</span>
            <motion.div
              animate={{ rotate: isExpanded ? 180 : 0 }}
              transition={{ duration: 0.2 }}
            >
              <MdExpandMore className="w-5 h-5" />
            </motion.div>
          </button>
        )}
      </div>

      {/* Description */}
      {citation.description && (
        <div className="p-4 bg-white dark:bg-gray-800 border-t border-blue-200 dark:border-blue-800">
          <p className="text-sm text-gray-700 dark:text-gray-300">
            {citation.description}
          </p>
        </div>
      )}

      {/* Relevance Score */}
      {citation.relevanceScore !== undefined && (
        <div className="px-4 py-2 bg-blue-100 dark:bg-blue-900/30 border-t border-blue-200 dark:border-blue-800">
          <div className="flex items-center justify-between text-xs">
            <span className="text-gray-600 dark:text-gray-400">관련성</span>
            <div className="flex items-center gap-2">
              <div className="w-32 h-2 bg-gray-300 dark:bg-gray-700 rounded-full overflow-hidden">
                <div
                  className="h-full bg-blue-600 dark:bg-blue-500 transition-all"
                  style={{ width: `${citation.relevanceScore * 100}%` }}
                />
              </div>
              <span className="text-blue-700 dark:text-blue-300 font-semibold">
                {Math.round(citation.relevanceScore * 100)}%
              </span>
            </div>
          </div>
        </div>
      )}
    </motion.div>
  )
}
