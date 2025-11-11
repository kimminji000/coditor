import React, { useState } from 'react'
import { PlusCircle, History, MoreVertical, Download, Share2, Trash2, Settings } from 'lucide-react'
import { Menu } from '@headlessui/react'
import type { Project } from '../../types/project'
import { Typography, Badge } from '@components/common'
import { ChatHistorySidebar } from './ChatHistorySidebar'
import { useChatStore } from '@stores/chatStore'
import { cn } from '@utils/cn'

interface ChatHeaderProps {
  project?: Project | null
  onNewChat: () => void
}

/**
 * ChatHeader Component
 * Header for chat panel with actions
 */
export const ChatHeader: React.FC<ChatHeaderProps> = ({
  project,
  onNewChat,
}) => {
  const [showHistory, setShowHistory] = useState(false)
  const {
    sessions,
    currentSession,
    selectSession,
    deleteSession,
    clearHistory,
  } = useChatStore()

  const handleExport = (format: 'text' | 'json') => {
    if (!currentSession) return

    let content: string
    let filename: string
    let mimeType: string

    if (format === 'json') {
      content = JSON.stringify(currentSession, null, 2)
      filename = `${currentSession.title}.json`
      mimeType = 'application/json'
    } else {
      content = currentSession.messages
        .filter((m) => m.role !== 'system')
        .map((m) => {
          const role = m.role === 'user' ? '사용자' : 'AI'
          return `[${role}]\n${m.content}\n`
        })
        .join('\n')
      filename = `${currentSession.title}.txt`
      mimeType = 'text/plain'
    }

    const blob = new Blob([content], { type: mimeType })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = filename
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }

  const handleShare = async () => {
    if (!currentSession) return

    const shareUrl = `${window.location.origin}/chat/${currentSession.id}`

    try {
      await navigator.clipboard.writeText(shareUrl)
      // TODO: Show toast notification
      console.log('Link copied to clipboard')
    } catch (error) {
      console.error('Failed to copy link:', error)
    }
  }

  const handleDeleteCurrent = () => {
    if (!currentSession) return

    if (confirm(`"${currentSession.title}" 대화를 삭제하시겠습니까?`)) {
      deleteSession(currentSession.id)
    }
  }

  const handleClearAll = () => {
    if (confirm('모든 대화 기록을 삭제하시겠습니까? 이 작업은 되돌릴 수 없습니다.')) {
      clearHistory()
    }
  }

  return (
    <>
      <div
        className={cn(
          'h-16 px-4 flex items-center justify-between',
          'border-b border-gray-200 dark:border-gray-800',
          'bg-white dark:bg-gray-900'
        )}
      >
        {/* Project info */}
        <div className="flex items-center gap-3">
          {project ? (
            <>
              <Typography variant="h6">{project.name}</Typography>
              <Badge
                variant={
                  project.status === 'active'
                    ? 'success'
                    : project.status === 'error'
                      ? 'error'
                      : 'secondary'
                }
                size="sm"
              >
                {project.status === 'active'
                  ? '활성'
                  : project.status === 'error'
                    ? '오류'
                    : '보관됨'}
              </Badge>
            </>
          ) : (
            <Typography variant="h6">일반 대화</Typography>
          )}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          {/* New chat button */}
          <button
            onClick={onNewChat}
            className={cn(
              'p-2 rounded-lg transition-colors',
              'text-gray-600 dark:text-gray-400',
              'hover:bg-gray-100 dark:hover:bg-gray-800',
              'hover:text-gray-900 dark:hover:text-gray-100'
            )}
            title="새 대화"
          >
            <PlusCircle className="w-5 h-5" />
          </button>

          {/* History button */}
          <button
            onClick={() => setShowHistory(true)}
            className={cn(
              'p-2 rounded-lg transition-colors',
              'text-gray-600 dark:text-gray-400',
              'hover:bg-gray-100 dark:hover:bg-gray-800',
              'hover:text-gray-900 dark:hover:text-gray-100'
            )}
            title="대화 기록"
          >
            <History className="w-5 h-5" />
          </button>

          {/* More menu */}
          <Menu as="div" className="relative">
            <Menu.Button
              className={cn(
                'p-2 rounded-lg transition-colors',
                'text-gray-600 dark:text-gray-400',
                'hover:bg-gray-100 dark:hover:bg-gray-800',
                'hover:text-gray-900 dark:hover:text-gray-100'
              )}
              title="더보기"
            >
              <MoreVertical className="w-5 h-5" />
            </Menu.Button>

            <Menu.Items
              className={cn(
                'absolute right-0 mt-2 w-56 origin-top-right',
                'bg-white dark:bg-gray-800',
                'border border-gray-200 dark:border-gray-700',
                'rounded-lg shadow-lg',
                'focus:outline-none',
                'z-10'
              )}
            >
              <div className="py-1">
                {/* Export options */}
                <Menu.Item>
                  {({ active }) => (
                    <button
                      onClick={() => handleExport('text')}
                      disabled={!currentSession}
                      className={cn(
                        'w-full px-4 py-2 text-left flex items-center gap-3',
                        active && 'bg-gray-50 dark:bg-gray-700',
                        !currentSession && 'opacity-50 cursor-not-allowed'
                      )}
                    >
                      <Download className="w-4 h-4" />
                      <span>텍스트로 내보내기</span>
                    </button>
                  )}
                </Menu.Item>

                <Menu.Item>
                  {({ active }) => (
                    <button
                      onClick={() => handleExport('json')}
                      disabled={!currentSession}
                      className={cn(
                        'w-full px-4 py-2 text-left flex items-center gap-3',
                        active && 'bg-gray-50 dark:bg-gray-700',
                        !currentSession && 'opacity-50 cursor-not-allowed'
                      )}
                    >
                      <Download className="w-4 h-4" />
                      <span>JSON으로 내보내기</span>
                    </button>
                  )}
                </Menu.Item>

                {/* Share */}
                <Menu.Item>
                  {({ active }) => (
                    <button
                      onClick={handleShare}
                      disabled={!currentSession}
                      className={cn(
                        'w-full px-4 py-2 text-left flex items-center gap-3',
                        active && 'bg-gray-50 dark:bg-gray-700',
                        !currentSession && 'opacity-50 cursor-not-allowed'
                      )}
                    >
                      <Share2 className="w-4 h-4" />
                      <span>대화 공유</span>
                    </button>
                  )}
                </Menu.Item>

                <div className="border-t border-gray-200 dark:border-gray-700 my-1" />

                {/* Delete current */}
                <Menu.Item>
                  {({ active }) => (
                    <button
                      onClick={handleDeleteCurrent}
                      disabled={!currentSession}
                      className={cn(
                        'w-full px-4 py-2 text-left flex items-center gap-3',
                        'text-error-600 dark:text-error-400',
                        active && 'bg-error-50 dark:bg-error-900/20',
                        !currentSession && 'opacity-50 cursor-not-allowed'
                      )}
                    >
                      <Trash2 className="w-4 h-4" />
                      <span>현재 대화 삭제</span>
                    </button>
                  )}
                </Menu.Item>

                {/* Clear all */}
                <Menu.Item>
                  {({ active }) => (
                    <button
                      onClick={handleClearAll}
                      disabled={sessions.length === 0}
                      className={cn(
                        'w-full px-4 py-2 text-left flex items-center gap-3',
                        'text-error-600 dark:text-error-400',
                        active && 'bg-error-50 dark:bg-error-900/20',
                        sessions.length === 0 && 'opacity-50 cursor-not-allowed'
                      )}
                    >
                      <Trash2 className="w-4 h-4" />
                      <span>모든 대화 삭제</span>
                    </button>
                  )}
                </Menu.Item>

                <div className="border-t border-gray-200 dark:border-gray-700 my-1" />

                {/* Settings */}
                <Menu.Item>
                  {({ active }) => (
                    <button
                      onClick={() => console.log('Settings clicked')}
                      className={cn(
                        'w-full px-4 py-2 text-left flex items-center gap-3',
                        active && 'bg-gray-50 dark:bg-gray-700'
                      )}
                    >
                      <Settings className="w-4 h-4" />
                      <span>설정</span>
                    </button>
                  )}
                </Menu.Item>
              </div>
            </Menu.Items>
          </Menu>
        </div>
      </div>

      {/* History sidebar */}
      <ChatHistorySidebar
        isOpen={showHistory}
        onClose={() => setShowHistory(false)}
        sessions={sessions}
        currentSessionId={currentSession?.id}
        onSelectSession={selectSession}
        onDeleteSession={deleteSession}
      />
    </>
  )
}

export default ChatHeader
