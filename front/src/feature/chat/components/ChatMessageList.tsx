import React, { useEffect, useRef } from 'react'

import type { ChatMessage as ChatMessageType } from '../types/message'

import { ChatMessage } from './ChatMessage'

interface ChatMessageListProps {
  messages: ChatMessageType[]
  isLoading?: boolean
  isSidebarCollapsed?: boolean
}

/**
 * Chat message list component
 * Displays all messages in a conversation with auto-scroll
 */

export const ChatMessageList: React.FC<ChatMessageListProps> = ({
  messages,
  isLoading = false,
  isSidebarCollapsed = false,
}) => {
  const messagesEndRef = useRef<HTMLDivElement>(null)

  // Auto-scroll to bottom when new messages arrive or loading state changes
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isLoading])

  if (messages.length === 0) {
    return null
  }

  return (
    <div className="px-16 py-8 space-y-8">
      {messages.map((message) => (
        <ChatMessage
          key={message.id}
          message={message}
          isSidebarCollapsed={isSidebarCollapsed}
        />
      ))}

      {/* Loading Indicator */}
      {isLoading && (
        <div
          className={`flex items-start gap-4 ${isSidebarCollapsed ? 'max-w-7xl' : 'max-w-6xl'} mx-auto`}
        >
          {/* AI Avatar */}
          <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-semibold">
            AI
          </div>

          {/* Loading Message */}
          <div className="flex-1">
            <div className="bg-gray-100 dark:bg-gray-800 rounded-2xl rounded-tl-none px-6 py-4 inline-block">
              <div className="flex items-center gap-2">
                <div className="flex gap-1">
                  <div
                    className="w-2 h-2 bg-gray-400 dark:bg-gray-500 rounded-full animate-bounce"
                    style={{ animationDelay: '0ms' }}
                  />
                  <div
                    className="w-2 h-2 bg-gray-400 dark:bg-gray-500 rounded-full animate-bounce"
                    style={{ animationDelay: '150ms' }}
                  />
                  <div
                    className="w-2 h-2 bg-gray-400 dark:bg-gray-500 rounded-full animate-bounce"
                    style={{ animationDelay: '300ms' }}
                  />
                </div>
                <span className="text-sm text-gray-600 dark:text-gray-400">
                  답변 생성 중...
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      <div ref={messagesEndRef} />
    </div>
  )
}
