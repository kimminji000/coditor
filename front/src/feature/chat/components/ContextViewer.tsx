import React, { useState } from 'react'
import { MdContentCopy, MdCheck } from 'react-icons/md'

interface ContextViewerProps {
  fileName: string
  data: unknown
  contextType?: string
}

/**
 * Context file JSON viewer component
 * VSCode-style read-only JSON viewer with copy functionality
 */
export const ContextViewer: React.FC<ContextViewerProps> = ({
  fileName,
  data,
  contextType,
}) => {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(JSON.stringify(data, null, 2))
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (error) {
      console.error('Failed to copy:', error)
    }
  }

  // Format JSON with syntax highlighting
  const formatJSON = (obj: unknown): string => {
    return JSON.stringify(obj, null, 2)
  }

  return (
    <div className="flex-1 flex flex-col h-full bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <div className="px-8 py-4 border-b border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="text-2xl">📄</span>
          <div>
            <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
              {fileName}
            </h2>
            {contextType && (
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Context Type: {contextType}
              </p>
            )}
          </div>
        </div>

        {/* Copy Button */}
        <button
          onClick={handleCopy}
          className="flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg transition-colors"
          style={{
            backgroundColor: copied ? '#10B981' : '#296CF2',
            color: 'white',
          }}
        >
          {copied ? (
            <>
              <MdCheck className="w-4 h-4" />
              <span>Copied!</span>
            </>
          ) : (
            <>
              <MdContentCopy className="w-4 h-4" />
              <span>Copy JSON</span>
            </>
          )}
        </button>
      </div>

      {/* JSON Content */}
      <div className="flex-1 overflow-auto px-8 py-6">
        <div className="max-w-5xl mx-auto">
          {data ? (
            <pre
              className="p-6 rounded-lg text-sm font-mono leading-relaxed overflow-x-auto"
              style={{
                backgroundColor: '#1e1e1e',
                color: '#d4d4d4',
              }}
            >
              <code>{formatJSON(data)}</code>
            </pre>
          ) : (
            <div className="flex items-center justify-center h-64">
              <div className="text-center">
                <p className="text-lg font-medium text-gray-500 dark:text-gray-400 mb-2">
                  No data available
                </p>
                <p className="text-sm text-gray-400 dark:text-gray-500">
                  Context data is loading or not yet collected
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Footer Info */}
      <div className="px-8 py-3 border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
        <p className="text-xs text-gray-500 dark:text-gray-400">
          📖 Read-only view | Data automatically collected from GitHub and AI
          conversations
        </p>
      </div>
    </div>
  )
}
