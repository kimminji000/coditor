import React from 'react'
import { motion } from 'framer-motion'
import ReactMarkdown from 'react-markdown'
import { formatDistanceToNow } from 'date-fns'
import { ko } from 'date-fns/locale'
import { Bot, User } from 'lucide-react'
import type { ChatMessage as ChatMessageType } from '../../types/chat'
import { CodeBlock } from './CodeBlock'
import { MessageActions } from './MessageActions'
import { cn } from '@utils/cn'

interface ChatMessageProps {
  message: ChatMessageType
  onRegenerate?: () => void
  onCopy?: (content: string) => void
  onFeedback?: (messageId: string, type: 'like' | 'dislike') => void
}

/**
 * ChatMessage Component
 * Individual chat message with markdown rendering
 */
export const ChatMessage: React.FC<ChatMessageProps> = ({
  message,
  onRegenerate,
  onCopy,
  onFeedback,
}) => {
  const isUser = message.role === 'user'
  const isSystem = message.role === 'system'

  // Format timestamp
  const formatTime = (timestamp: string) => {
    try {
      const date = new Date(timestamp)
      const now = new Date()
      const diffInHours = (now.getTime() - date.getTime()) / (1000 * 60 * 60)

      if (diffInHours < 24) {
        return formatDistanceToNow(date, { addSuffix: true, locale: ko })
      }

      return date.toLocaleString('ko-KR', {
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      })
    } catch {
      return ''
    }
  }

  // Don't render system messages
  if (isSystem) {
    return null
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className={cn(
        'group flex gap-3 px-4 py-4',
        isUser ? 'justify-end' : 'justify-start'
      )}
    >
      {/* Assistant avatar */}
      {!isUser && (
        <div className="flex-shrink-0">
          <div
            className={cn(
              'w-8 h-8 rounded-full flex items-center justify-center',
              'bg-primary-600 text-white'
            )}
          >
            <Bot className="w-5 h-5" />
          </div>
        </div>
      )}

      {/* Message content */}
      <div
        className={cn(
          'flex flex-col gap-1 max-w-[70%]',
          isUser ? 'items-end' : 'items-start'
        )}
      >
        {/* Message bubble */}
        <div
          className={cn(
            'rounded-2xl px-4 py-2.5',
            isUser
              ? 'bg-primary-600 text-white rounded-tr-sm'
              : 'bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-gray-100 rounded-tl-sm'
          )}
        >
          {/* Markdown content */}
          <div
            className={cn(
              'prose prose-sm max-w-none',
              isUser
                ? 'prose-invert'
                : 'prose-gray dark:prose-invert',
              'prose-p:my-2 prose-p:leading-relaxed',
              'prose-pre:p-0 prose-pre:m-0 prose-pre:bg-transparent',
              'prose-code:before:content-none prose-code:after:content-none',
              'prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded',
              'prose-code:bg-gray-200 dark:prose-code:bg-gray-700',
              'prose-headings:mt-4 prose-headings:mb-2',
              'prose-ul:my-2 prose-ol:my-2',
              'prose-li:my-1'
            )}
          >
            <ReactMarkdown
              components={{
                code: ({ node, className, children, ...props }) => {
                  const match = /language-(\w+)/.exec(className || '')
                  const isInline = !match

                  if (isInline) {
                    return (
                      <code className={className} {...props}>
                        {children}
                      </code>
                    )
                  }

                  return (
                    <CodeBlock
                      language={match[1]}
                      code={String(children).replace(/\n$/, '')}
                    />
                  )
                },
              }}
            >
              {message.content}
            </ReactMarkdown>

            {/* Typing cursor for streaming */}
            {message.isStreaming && (
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 1, 0] }}
                transition={{ duration: 1, repeat: Infinity }}
                className="inline-block w-1 h-4 ml-0.5 bg-current"
              />
            )}
          </div>
        </div>

        {/* Timestamp */}
        <div
          className={cn(
            'text-xs text-gray-500 dark:text-gray-400 px-2',
            isUser && 'text-right'
          )}
        >
          {formatTime(message.timestamp)}
        </div>

        {/* Actions (assistant only) */}
        {!isUser && (
          <MessageActions
            messageId={message.id}
            content={message.content}
            isAssistant
            onRegenerate={onRegenerate}
            onCopy={onCopy}
            onFeedback={onFeedback}
          />
        )}
      </div>

      {/* User avatar */}
      {isUser && (
        <div className="flex-shrink-0">
          <div
            className={cn(
              'w-8 h-8 rounded-full flex items-center justify-center',
              'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
            )}
          >
            <User className="w-5 h-5" />
          </div>
        </div>
      )}
    </motion.div>
  )
}

export default ChatMessage
