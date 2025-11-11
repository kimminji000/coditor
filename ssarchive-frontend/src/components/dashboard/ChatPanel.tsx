import React from 'react'
import { MessageSquare } from 'lucide-react'
import { Typography, Button } from '@components/common'
import { ChatInterface } from '@components/chat/ChatInterface'
import { useProjectStore } from '@stores/projectStore'
import { useChatStore } from '@stores/chatStore'
import { cn } from '@utils/cn'

/**
 * ChatPanel Component
 * Right panel for AI chat interface
 */
export const ChatPanel: React.FC = () => {
  const { selectedProject } = useProjectStore()
  const { createSession } = useChatStore()

  const handleStartGeneralChat = () => {
    createSession()
  }

  // Show empty state if no project is selected
  if (!selectedProject) {
    return (
      <div className="h-full flex items-center justify-center bg-gray-900">
        <div className="text-center px-4 max-w-md">
          {/* Icon */}
          <div
            className={cn(
              'w-16 h-16 mx-auto mb-4 rounded-full',
              'bg-gray-800',
              'flex items-center justify-center'
            )}
          >
            <MessageSquare className="w-8 h-8 text-gray-400" />
          </div>

          {/* Message */}
          <Typography variant="h5" className="mb-2 text-white">
            AI 어시스턴트와 대화하기
          </Typography>
          <Typography variant="body" className="mb-6 text-gray-400">
            프로젝트를 선택하면 해당 프로젝트에 대해 AI와 대화할 수 있습니다.
          </Typography>

          {/* Action button */}
          <Button variant="primary" onClick={handleStartGeneralChat}>
            일반 대화 시작하기
          </Button>
        </div>
      </div>
    )
  }

  // Show chat interface with selected project
  return <ChatInterface project={selectedProject} />
}

export default ChatPanel
