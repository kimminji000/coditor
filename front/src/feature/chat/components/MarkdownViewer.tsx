import React from 'react'
import { MdArrowBack } from 'react-icons/md'

import { MarkdownRenderer } from './MarkdownRenderer'

/**
 * Markdown Viewer component
 * Displays markdown content in a clean, readable format
 */

interface MarkdownViewerProps {
  title: string
  content: string
  createdAt?: string
  onBack?: () => void
}

export const MarkdownViewer: React.FC<MarkdownViewerProps> = ({
  title,
  content,
  createdAt,
  onBack,
}) => {
  return (
    <div className="flex-1 overflow-y-auto px-16 py-8 relative">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          {onBack && (
            <button
              onClick={onBack}
              className="
                flex items-center gap-2
                mb-4
                px-3 py-1.5
                text-sm font-medium
                text-gray-600 dark:text-gray-400
                hover:text-gray-900 dark:hover:text-gray-100
                hover:bg-gray-100 dark:hover:bg-gray-700
                rounded-lg
                transition-colors
              "
            >
              <MdArrowBack className="w-4 h-4" />
              <span>목록으로</span>
            </button>
          )}
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">
            {title}
          </h1>
          {createdAt && (
            <p className="text-sm text-gray-500 dark:text-gray-400">
              작성일: {createdAt}
            </p>
          )}
        </div>

        {/* Markdown Content */}
        <div className="
          prose prose-base
          dark:prose-invert
          max-w-none
          prose-headings:font-bold
          prose-h1:text-2xl
          prose-h2:text-xl
          prose-h3:text-lg
          prose-p:text-gray-700 dark:prose-p:text-gray-300
          prose-p:text-base
          prose-a:text-blue-600 dark:prose-a:text-blue-400
          prose-code:text-pink-600 dark:prose-code:text-pink-400
          prose-pre:bg-gray-900 dark:prose-pre:bg-gray-950
          prose-blockquote:border-l-blue-500
          prose-strong:text-gray-900 dark:prose-strong:text-gray-100
        ">
          <MarkdownRenderer content={content} />
        </div>
      </div>
    </div>
  )
}

