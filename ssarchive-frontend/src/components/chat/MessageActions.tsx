import React, { useState } from 'react'
import { Copy, RotateCw, ThumbsUp, ThumbsDown, Check } from 'lucide-react'
import { cn } from '@utils/cn'

interface MessageActionsProps {
  messageId: string
  content: string
  isAssistant?: boolean
  onRegenerate?: () => void
  onCopy?: (content: string) => void
  onFeedback?: (messageId: string, type: 'like' | 'dislike') => void
}

/**
 * MessageActions Component
 * Action buttons for chat messages
 */
export const MessageActions: React.FC<MessageActionsProps> = ({
  messageId,
  content,
  isAssistant = false,
  onRegenerate,
  onCopy,
  onFeedback,
}) => {
  const [copied, setCopied] = useState(false)
  const [feedback, setFeedback] = useState<'like' | 'dislike' | null>(null)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(content)
      setCopied(true)
      onCopy?.(content)
      setTimeout(() => setCopied(false), 2000)
    } catch (error) {
      console.error('Failed to copy message:', error)
    }
  }

  const handleFeedback = (type: 'like' | 'dislike') => {
    const newFeedback = feedback === type ? null : type
    setFeedback(newFeedback)
    if (newFeedback) {
      onFeedback?.(messageId, newFeedback)
    }
  }

  return (
    <div className="flex items-center gap-1 mt-2 opacity-0 group-hover:opacity-100 transition-opacity">
      {/* Copy button */}
      <button
        onClick={handleCopy}
        className={cn(
          'p-1.5 rounded transition-colors',
          copied
            ? 'text-success-600 dark:text-success-400'
            : 'text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200',
          'hover:bg-gray-100 dark:hover:bg-gray-800'
        )}
        title={copied ? 'Copied!' : 'Copy message'}
      >
        {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
      </button>

      {/* Regenerate button (assistant only) */}
      {isAssistant && onRegenerate && (
        <button
          onClick={onRegenerate}
          className={cn(
            'p-1.5 rounded transition-colors',
            'text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200',
            'hover:bg-gray-100 dark:hover:bg-gray-800'
          )}
          title="Regenerate response"
        >
          <RotateCw className="w-4 h-4" />
        </button>
      )}

      {/* Feedback buttons (assistant only) */}
      {isAssistant && onFeedback && (
        <>
          <div className="w-px h-4 bg-gray-300 dark:bg-gray-600 mx-1" />
          <button
            onClick={() => handleFeedback('like')}
            className={cn(
              'p-1.5 rounded transition-colors',
              feedback === 'like'
                ? 'text-primary-600 dark:text-primary-400 bg-primary-50 dark:bg-primary-900/20'
                : 'text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200',
              'hover:bg-gray-100 dark:hover:bg-gray-800'
            )}
            title="Good response"
          >
            <ThumbsUp className="w-4 h-4" />
          </button>
          <button
            onClick={() => handleFeedback('dislike')}
            className={cn(
              'p-1.5 rounded transition-colors',
              feedback === 'dislike'
                ? 'text-error-600 dark:text-error-400 bg-error-50 dark:bg-error-900/20'
                : 'text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200',
              'hover:bg-gray-100 dark:hover:bg-gray-800'
            )}
            title="Bad response"
          >
            <ThumbsDown className="w-4 h-4" />
          </button>
        </>
      )}
    </div>
  )
}

export default MessageActions
