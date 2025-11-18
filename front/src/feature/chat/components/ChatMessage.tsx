import React from 'react'
import { MdPerson, MdSmartToy } from 'react-icons/md'

import type { ChatMessage as ChatMessageType } from '../types/message'

import { VisualizationParser } from './VisualizationParser'

interface ChatMessageProps {
  message: ChatMessageType
  isSidebarCollapsed?: boolean
}

/**
 * Individual chat message component
 * Displays user or assistant messages
 */

export const ChatMessage: React.FC<ChatMessageProps> = ({
  message,
  isSidebarCollapsed = false,
}) => {
  const isUser = message.role === 'user'
  const isSystem = message.role === 'system'

  if (isSystem) {
    return (
      <div className="flex justify-center py-2">
        <span className="text-xs text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-800 px-3 py-1 rounded-full">
          {message.content}
        </span>
      </div>
    )
  }

  return (
    <div className={`flex gap-4 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}>
      {/* Avatar */}
      <div
        className={`
          flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center
          ${isUser ? 'bg-blue-600' : 'bg-gradient-to-br from-purple-600 to-pink-600'}
          text-white shadow-md
        `}
      >
        {isUser ? (
          <MdPerson className="w-6 h-6" />
        ) : (
          <MdSmartToy className="w-6 h-6" />
        )}
      </div>

      {/* Message Content */}
      <div
        className={`flex-1 ${isSidebarCollapsed ? 'max-w-7xl' : 'max-w-6xl'} ${isUser ? 'items-end' : 'items-start'}`}
      >
        <div
          className={`
            ${isUser ? 'px-10 py-6' : 'px-12 py-7'} rounded-2xl
            ${
              isUser
                ? 'bg-blue-600 text-white rounded-tr-none'
                : 'bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 rounded-tl-none shadow-md border border-gray-200 dark:border-gray-700'
            }
            ${isUser ? 'shadow-sm' : ''}
          `}
        >
          {isUser ? (
            <p className="text-base leading-relaxed whitespace-pre-wrap">
              {message.content}
            </p>
          ) : (
            <VisualizationParser
              content={message.content}
              metadata={message.metadata}
            />
          )}
        </div>
        <span className="text-xs text-gray-500 dark:text-gray-400 mt-1 block px-2">
          {new Date(message.timestamp).toLocaleTimeString('ko-KR', {
            hour: '2-digit',
            minute: '2-digit',
          })}
        </span>
      </div>
    </div>
  )
}
