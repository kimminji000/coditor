import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, X, MessageSquare, Trash2 } from 'lucide-react'
import { formatDistanceToNow } from 'date-fns'
import { ko } from 'date-fns/locale'
import type { ChatSession } from '../../types/chat'
import { Typography } from '@components/common'
import { cn } from '@utils/cn'

interface ChatHistorySidebarProps {
  isOpen: boolean
  onClose: () => void
  sessions: ChatSession[]
  currentSessionId?: string
  onSelectSession: (sessionId: string) => void
  onDeleteSession: (sessionId: string) => void
}

/**
 * ChatHistorySidebar Component
 * Slide-in sidebar showing chat history
 */
export const ChatHistorySidebar: React.FC<ChatHistorySidebarProps> = ({
  isOpen,
  onClose,
  sessions,
  currentSessionId,
  onSelectSession,
  onDeleteSession,
}) => {
  const [searchQuery, setSearchQuery] = useState('')

  // Filter sessions by search query
  const filteredSessions = sessions.filter((session) => {
    const query = searchQuery.toLowerCase()
    return (
      session.title.toLowerCase().includes(query) ||
      session.messages.some((msg) => msg.content.toLowerCase().includes(query))
    )
  })

  // Group sessions by date
  const groupedSessions = filteredSessions.reduce(
    (groups, session) => {
      const date = new Date(session.createdAt)
      const now = new Date()
      const diffInHours = (now.getTime() - date.getTime()) / (1000 * 60 * 60)

      let key: string
      if (diffInHours < 24) {
        key = '오늘'
      } else if (diffInHours < 48) {
        key = '어제'
      } else if (diffInHours < 168) {
        key = '지난 7일'
      } else if (diffInHours < 720) {
        key = '지난 30일'
      } else {
        key = '이전'
      }

      if (!groups[key]) {
        groups[key] = []
      }
      groups[key].push(session)
      return groups
    },
    {} as Record<string, ChatSession[]>
  )

  const handleSelectSession = (sessionId: string) => {
    onSelectSession(sessionId)
    onClose()
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 z-40"
          />

          {/* Sidebar */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className={cn(
              'fixed top-0 right-0 bottom-0 w-80 z-50',
              'bg-white dark:bg-gray-900',
              'border-l border-gray-200 dark:border-gray-800',
              'shadow-2xl',
              'flex flex-col'
            )}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200 dark:border-gray-800">
              <Typography variant="h6">대화 기록</Typography>
              <button
                onClick={onClose}
                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Search */}
            <div className="px-4 py-3 border-b border-gray-200 dark:border-gray-800">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="대화 검색..."
                  className={cn(
                    'w-full pl-9 pr-3 py-2 rounded-lg',
                    'bg-gray-50 dark:bg-gray-800',
                    'border border-gray-300 dark:border-gray-700',
                    'focus:outline-none focus:ring-2 focus:ring-primary-500',
                    'text-sm'
                  )}
                />
              </div>
            </div>

            {/* Session list */}
            <div className="flex-1 overflow-y-auto">
              {filteredSessions.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center px-4">
                  <MessageSquare className="w-12 h-12 text-gray-400 mb-3" />
                  <Typography variant="body" color="muted">
                    {searchQuery ? '검색 결과가 없습니다' : '대화 기록이 없습니다'}
                  </Typography>
                </div>
              ) : (
                <div className="py-2">
                  {Object.entries(groupedSessions).map(([dateGroup, sessions]) => (
                    <div key={dateGroup} className="mb-4">
                      {/* Date group header */}
                      <div className="px-4 py-1.5 text-xs font-medium text-gray-500 dark:text-gray-400">
                        {dateGroup}
                      </div>

                      {/* Sessions */}
                      {sessions.map((session) => {
                        const isActive = session.id === currentSessionId
                        const messageCount = session.messages.filter(
                          (m) => m.role !== 'system'
                        ).length

                        return (
                          <div
                            key={session.id}
                            className={cn(
                              'group relative px-4 py-3 cursor-pointer',
                              'hover:bg-gray-50 dark:hover:bg-gray-800',
                              'transition-colors',
                              isActive && 'bg-primary-50 dark:bg-primary-900/20'
                            )}
                            onClick={() => handleSelectSession(session.id)}
                          >
                            <div className="flex items-start gap-3">
                              <MessageSquare
                                className={cn(
                                  'w-4 h-4 mt-0.5 flex-shrink-0',
                                  isActive
                                    ? 'text-primary-600 dark:text-primary-400'
                                    : 'text-gray-400'
                                )}
                              />
                              <div className="flex-1 min-w-0">
                                <Typography
                                  variant="body"
                                  className={cn(
                                    'font-medium truncate',
                                    isActive && 'text-primary-600 dark:text-primary-400'
                                  )}
                                >
                                  {session.title}
                                </Typography>
                                <div className="flex items-center gap-2 mt-1 text-xs text-gray-500 dark:text-gray-400">
                                  <span>{messageCount}개 메시지</span>
                                  <span>•</span>
                                  <span>
                                    {formatDistanceToNow(new Date(session.updatedAt), {
                                      addSuffix: true,
                                      locale: ko,
                                    })}
                                  </span>
                                </div>
                              </div>

                              {/* Delete button */}
                              <button
                                onClick={(e) => {
                                  e.stopPropagation()
                                  onDeleteSession(session.id)
                                }}
                                className={cn(
                                  'p-1.5 rounded opacity-0 group-hover:opacity-100',
                                  'hover:bg-error-50 dark:hover:bg-error-900/20',
                                  'text-gray-400 hover:text-error-600 dark:hover:text-error-400',
                                  'transition-all'
                                )}
                                title="대화 삭제"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

export default ChatHistorySidebar
