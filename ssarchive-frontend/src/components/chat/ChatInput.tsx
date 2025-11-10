import React, { useState, useRef, useEffect } from 'react'
import { Send, Square } from 'lucide-react'
import { cn } from '@utils/cn'

interface ChatInputProps {
  onSend: (message: string) => void
  onStop?: () => void
  disabled?: boolean
  isLoading?: boolean
  placeholder?: string
}

/**
 * ChatInput Component
 * Auto-resizing textarea for chat messages
 */
export const ChatInput: React.FC<ChatInputProps> = ({
  onSend,
  onStop,
  disabled = false,
  isLoading = false,
  placeholder = '메시지를 입력하세요...',
}) => {
  const [message, setMessage] = useState('')
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  // Auto-resize textarea
  useEffect(() => {
    const textarea = textareaRef.current
    if (!textarea) return

    // Reset height to calculate new height
    textarea.style.height = 'auto'

    // Calculate new height (max 5 lines ~= 120px)
    const newHeight = Math.min(textarea.scrollHeight, 120)
    textarea.style.height = `${newHeight}px`
  }, [message])

  // Focus on mount
  useEffect(() => {
    textareaRef.current?.focus()
  }, [])

  // Keyboard shortcut (Cmd/Ctrl + K to focus)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        textareaRef.current?.focus()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  const handleSubmit = () => {
    const trimmed = message.trim()
    if (!trimmed || disabled || isLoading) return

    onSend(trimmed)
    setMessage('')

    // Reset textarea height
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto'
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    // Enter to send, Shift+Enter for new line
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSubmit()
    }

    // Esc to cancel
    if (e.key === 'Escape') {
      e.preventDefault()
      setMessage('')
      if (textareaRef.current) {
        textareaRef.current.style.height = 'auto'
      }
    }
  }

  return (
    <div className="border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900">
      <div className="max-w-4xl mx-auto px-4 py-4">
        {/* Status indicator */}
        {isLoading && (
          <div className="mb-2 text-xs text-gray-500 dark:text-gray-400 flex items-center gap-2">
            <div className="flex gap-1">
              <div className="w-2 h-2 bg-primary-600 rounded-full animate-bounce" />
              <div
                className="w-2 h-2 bg-primary-600 rounded-full animate-bounce"
                style={{ animationDelay: '0.1s' }}
              />
              <div
                className="w-2 h-2 bg-primary-600 rounded-full animate-bounce"
                style={{ animationDelay: '0.2s' }}
              />
            </div>
            <span>AI가 입력 중...</span>
          </div>
        )}

        {/* Input container */}
        <div className="relative flex items-end gap-2">
          {/* Textarea */}
          <div className="flex-1 relative">
            <textarea
              ref={textareaRef}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={handleKeyDown}
              disabled={disabled || isLoading}
              placeholder={placeholder}
              rows={1}
              className={cn(
                'w-full px-4 py-3 pr-12',
                'bg-gray-50 dark:bg-gray-800',
                'border border-gray-300 dark:border-gray-700',
                'rounded-2xl resize-none',
                'focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent',
                'placeholder:text-gray-400 dark:placeholder:text-gray-500',
                'text-gray-900 dark:text-gray-100',
                'disabled:opacity-50 disabled:cursor-not-allowed',
                'transition-all'
              )}
              style={{ minHeight: '48px', maxHeight: '120px' }}
            />

            {/* Character count (optional) */}
            {message.length > 0 && (
              <div className="absolute right-3 bottom-3 text-xs text-gray-400 dark:text-gray-500">
                {message.length}
              </div>
            )}
          </div>

          {/* Send / Stop button */}
          {isLoading && onStop ? (
            <button
              onClick={onStop}
              className={cn(
                'flex-shrink-0 p-3 rounded-xl',
                'bg-error-600 hover:bg-error-700',
                'text-white transition-colors',
                'focus:outline-none focus:ring-2 focus:ring-error-500 focus:ring-offset-2'
              )}
              title="응답 중단"
            >
              <Square className="w-5 h-5" />
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              disabled={!message.trim() || disabled || isLoading}
              className={cn(
                'flex-shrink-0 p-3 rounded-xl',
                'bg-primary-600 hover:bg-primary-700',
                'text-white transition-colors',
                'disabled:opacity-50 disabled:cursor-not-allowed',
                'focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2'
              )}
              title="전송 (Enter)"
            >
              <Send className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Helper text */}
        <div className="mt-2 text-xs text-gray-500 dark:text-gray-400 text-center">
          <kbd className="px-1.5 py-0.5 bg-gray-200 dark:bg-gray-700 rounded">
            Enter
          </kbd>{' '}
          전송,{' '}
          <kbd className="px-1.5 py-0.5 bg-gray-200 dark:bg-gray-700 rounded">
            Shift + Enter
          </kbd>{' '}
          줄바꿈
        </div>
      </div>
    </div>
  )
}

export default ChatInput
