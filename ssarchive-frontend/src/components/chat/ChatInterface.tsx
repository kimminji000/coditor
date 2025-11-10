import React, { useEffect, useRef } from 'react'
import { Bot } from 'lucide-react'
import type { Project } from '../../types/project'
import { Typography, Spinner } from '@components/common'
import { ChatHeader } from './ChatHeader'
import { ChatMessage } from './ChatMessage'
import { ChatInput } from './ChatInput'
import { useChatStore } from '@stores/chatStore'
import { cn } from '@utils/cn'

interface ChatInterfaceProps {
  project?: Project | null
}

/**
 * ChatInterface Component
 * Complete chat interface with messages and input
 */
export const ChatInterface: React.FC<ChatInterfaceProps> = ({ project }) => {
  const {
    currentSession,
    isLoading,
    isStreaming,
    createSession,
    streamMessage,
    stopStreaming,
  } = useChatStore()

  const messagesEndRef = useRef<HTMLDivElement>(null)
  const messagesContainerRef = useRef<HTMLDivElement>(null)

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' })
    }
  }, [currentSession?.messages])

  // Initialize session if none exists
  useEffect(() => {
    if (!currentSession) {
      createSession(project?.id, project?.name)
    }
  }, [project, currentSession, createSession])

  const handleNewChat = () => {
    createSession(project?.id, project?.name)
  }

  const handleSendMessage = async (content: string) => {
    // Use streaming for a more realistic feel
    await streamMessage(content)
  }

  const handleRegenerateMessage = () => {
    if (!currentSession || currentSession.messages.length === 0) return

    const lastUserMessage = [...currentSession.messages]
      .reverse()
      .find((m) => m.role === 'user')

    if (lastUserMessage) {
      handleSendMessage(lastUserMessage.content)
    }
  }

  const messages = currentSession?.messages.filter((m) => m.role !== 'system') || []

  // Suggested questions for empty state
  const suggestedQuestions = project
    ? [
        '프로젝트 코드 품질 분석해줘',
        '기술 스택 개선 방향 알려줘',
        '리팩토링이 필요한 부분 찾아줘',
        '성능 최적화 방법 추천해줘',
      ]
    : [
        '프로젝트 코드 품질 분석해줘',
        '기술 스택 개선 방향 알려줘',
        '다음에 배울 기술 추천해줘',
        'React 베스트 프랙티스 알려줘',
      ]

  return (
    <div className="h-full flex flex-col bg-gray-900">
      {/* Header */}
      <ChatHeader project={project} onNewChat={handleNewChat} />

      {/* Messages area */}
      <div
        ref={messagesContainerRef}
        className="flex-1 overflow-y-auto"
        style={{ scrollBehavior: 'smooth' }}
      >
        {messages.length === 0 ? (
          /* Empty state */
          <div className="h-full flex items-center justify-center">
            <div className="max-w-2xl mx-auto text-center px-4">
              {/* AI Icon */}
              <div
                className={cn(
                  'w-20 h-20 mx-auto mb-6 rounded-full',
                  'bg-gradient-to-br from-primary-500 to-primary-700',
                  'flex items-center justify-center',
                  'shadow-lg'
                )}
              >
                <Bot className="w-10 h-10 text-white" />
              </div>

              {/* Welcome message */}
              <Typography variant="h4" className="mb-3 text-white">
                안녕하세요! 무엇을 도와드릴까요?
              </Typography>

              <Typography variant="body" className="mb-8 text-gray-400">
                {project
                  ? `${project.name} 프로젝트에 대해 궁금한 점을 물어보세요.`
                  : '프로젝트 분석, 코드 리뷰, 기술 조언 등 다양한 도움을 드릴 수 있습니다.'}
              </Typography>

              {/* Suggested questions */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {suggestedQuestions.map((question, index) => (
                  <button
                    key={index}
                    onClick={() => handleSendMessage(question)}
                    className={cn(
                      'px-4 py-3 rounded-xl text-sm text-left',
                      'bg-gray-800 text-gray-300',
                      'border border-gray-700',
                      'hover:bg-gray-700 hover:text-white',
                      'hover:border-blue-500',
                      'transition-all',
                      'focus:outline-none focus:ring-2 focus:ring-blue-500'
                    )}
                  >
                    {question}
                  </button>
                ))}
              </div>
            </div>
          </div>
        ) : (
          /* Messages */
          <div className="max-w-4xl mx-auto py-4">
            {messages.map((message) => (
              <ChatMessage
                key={message.id}
                message={message}
                onRegenerate={
                  message.role === 'assistant' ? handleRegenerateMessage : undefined
                }
              />
            ))}

            {/* Loading indicator */}
            {isLoading && !isStreaming && (
              <div className="flex gap-3 px-4 py-4">
                <div className="flex-shrink-0">
                  <div className="w-8 h-8 rounded-full bg-primary-600 flex items-center justify-center text-white">
                    <Bot className="w-5 h-5" />
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Spinner size="sm" />
                  <Typography variant="body" color="muted" className="text-sm">
                    생각하는 중...
                  </Typography>
                </div>
              </div>
            )}

            {/* Scroll anchor */}
            <div ref={messagesEndRef} />
          </div>
        )}
      </div>

      {/* Input area */}
      <ChatInput
        onSend={handleSendMessage}
        onStop={stopStreaming}
        disabled={isLoading}
        isLoading={isStreaming}
        placeholder={
          project
            ? `${project.name}에 대해 물어보세요...`
            : '메시지를 입력하세요...'
        }
      />
    </div>
  )
}

export default ChatInterface
