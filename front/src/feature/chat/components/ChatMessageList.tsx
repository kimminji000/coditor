import React, { useEffect, useRef } from 'react'

import type { ChatMessage as ChatMessageType } from '../types/message'

import { ChatMessage } from './ChatMessage'

interface ChatMessageListProps {
  messages: ChatMessageType[]
}

/**
 * Chat message list component
 * Displays all messages in a conversation with auto-scroll
 */

export const ChatMessageList: React.FC<ChatMessageListProps> = ({
  messages,
}) => {
  const messagesEndRef = useRef<HTMLDivElement>(null)

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  if (messages.length === 0) {
    return null
  }

  return (
    <div className="flex-1 overflow-y-auto px-8 py-6 space-y-6">
      {messages.map((message) => (
        <ChatMessage key={message.id} message={message} />
      ))}
      <div ref={messagesEndRef} />
    </div>
  )
}
