import React, { useState, useRef, useEffect } from 'react'
import {
  MdLightbulb,
  MdAttachFile,
  MdMic,
  MdImage,
  MdSend,
} from 'react-icons/md'

import { ChatMessageList } from '../components/ChatMessageList'
import { ChatSidebar } from '../components/ChatSidebar'
import { StarterGrid } from '../components/StarterGrid'
import { mockChatStarters } from '../constants/mockAgents'
import { mockTreeData } from '../constants/mockTreeData'
import type { ChatStarter } from '../types/agent'
import type { TreeNode } from '../types/chat'
import type { ChatMessage, ChatSession } from '../types/message'

import { getProjects } from '@/feature/archive/api/projectApi'
import { getTags } from '@/feature/archive/api/tagApi'

/**
 * Main chat page with TypingMind-like layout
 * Now uses Chat Starters (채팅 스타터) instead of AI Agents
 */

export const ChatPage: React.FC = () => {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false)
  const [selectedNode, setSelectedNode] = useState<TreeNode | null>(null)
  const [inputValue, setInputValue] = useState('')
  const [currentSession, setCurrentSession] = useState<ChatSession | null>(null)
  const [sessions, setSessions] = useState<ChatSession[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [treeData, setTreeData] = useState<TreeNode[]>(mockTreeData)
  const [selectedStarter, setSelectedStarter] = useState<ChatStarter | null>(
    null,
  )
  const [projectContext, setProjectContext] = useState<{
    id: string
    name: string
  } | null>(null)
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  // Update Logs folder with sessions dynamically
  useEffect(() => {
    setTreeData((prevData) => {
      const newData = [...prevData]
      const logsFolder = newData.find((node) => node.id === 'logs')

      if (logsFolder) {
        logsFolder.children = sessions.map((session) => ({
          id: session.id,
          name: session.title,
          type: 'chat' as const,
          metadata: {
            icon: '💬',
            createdAt: getRelativeTime(session.createdAt),
          },
        }))
        logsFolder.metadata = {
          ...logsFolder.metadata,
          badge: sessions.length,
        }
      }

      return newData
    })
  }, [sessions])

  // Fetch Archive projects from API
  useEffect(() => {
    const fetchArchiveProjects = async () => {
      try {
        const response = await getProjects({
          page: 0,
          size: 50,
          sort: 'ordinalDesc',
        })

        if (response.ok && response.data) {
          setTreeData((prevData) => {
            const newData = [...prevData]
            const archiveFolder = newData.find((node) => node.id === 'archive')
            const data = response.data!

            if (archiveFolder) {
              archiveFolder.children = data.items.map((project) => ({
                id: `archive-${project.id}`,
                name: project.title,
                type: 'project' as const,
                metadata: {
                  icon: '📦',
                  createdAt: '최근',
                  resourceType: 'project' as const,
                  resourceId: project.id,
                },
              }))
              archiveFolder.metadata = {
                ...archiveFolder.metadata,
                badge: data.total,
              }
            }

            return newData
          })
        }
      } catch (error) {
        console.error('[API] 아카이브 프로젝트 조회 에러:', error)
      }
    }

    fetchArchiveProjects()
  }, [])

  // Fetch Tags from API
  useEffect(() => {
    const fetchTags = async () => {
      try {
        const response = await getTags({
          page: 0,
          size: 50,
        })

        if (response.ok && response.data) {
          setTreeData((prevData) => {
            const newData = [...prevData]
            const tagsFolder = newData.find((node) => node.id === 'tags')
            const data = response.data!

            if (tagsFolder) {
              tagsFolder.children = data.content.map((tag) => ({
                id: `tag-${tag.tagUuid}`,
                name: tag.tagName,
                type: 'tag' as const,
                metadata: {
                  icon: '🏷️',
                  createdAt: '최근',
                  resourceType: 'tag' as const,
                  resourceId: tag.tagUuid,
                },
              }))
              tagsFolder.metadata = {
                ...tagsFolder.metadata,
                badge: data.counts.total,
              }
            }

            return newData
          })
        }
      } catch (error) {
        console.error('[API] 태그 목록 조회 에러:', error)
      }
    }

    fetchTags()
  }, [])

  // Helper function to get relative time
  const getRelativeTime = (dateString: string): string => {
    const date = new Date(dateString)
    const now = new Date()
    const diffInMinutes = Math.floor(
      (now.getTime() - date.getTime()) / (1000 * 60),
    )

    if (diffInMinutes < 60) return `${diffInMinutes}m`
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h`
    if (diffInMinutes < 10080) return `${Math.floor(diffInMinutes / 1440)}d`
    if (diffInMinutes < 43200) return `${Math.floor(diffInMinutes / 10080)}w`
    return `${Math.floor(diffInMinutes / 43200)}mo`
  }

  // Create new session
  const createNewSession = (
    firstMessage?: string,
    starter?: ChatStarter,
    project?: { id: string; name: string },
  ): ChatSession => {
    const sessionId = `session-${Date.now()}`
    const messages: ChatMessage[] = []

    // Add system message if starter or project context exists
    if (starter) {
      messages.push({
        id: `msg-${Date.now()}-system`,
        role: 'system',
        content: `${starter.name} 스타터로 대화를 시작합니다.`,
        timestamp: new Date().toISOString(),
        starterContext: {
          id: starter.id,
          name: starter.name,
        },
      })
    }

    if (project) {
      messages.push({
        id: `msg-${Date.now()}-system-project`,
        role: 'system',
        content: `프로젝트 "${project.name}" 컨텍스트로 대화합니다.`,
        timestamp: new Date().toISOString(),
        projectContext: project,
      })
    }

    // Add first message if provided
    if (firstMessage) {
      messages.push({
        id: `msg-${Date.now()}-user`,
        role: 'user',
        content: firstMessage,
        timestamp: new Date().toISOString(),
        starterContext: starter
          ? { id: starter.id, name: starter.name }
          : undefined,
        projectContext: project,
      })
    }

    const newSession: ChatSession = {
      id: sessionId,
      title: firstMessage
        ? firstMessage.slice(0, 50) + (firstMessage.length > 50 ? '...' : '')
        : '새 대화',
      messages,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      starterContext: starter
        ? { id: starter.id, name: starter.name }
        : undefined,
      projectContext: project,
    }

    return newSession
  }

  // Send message
  const sendMessage = async (content: string) => {
    if (!content.trim()) return

    setIsLoading(true)

    // Create new session if none exists
    if (!currentSession) {
      const newSession = createNewSession(
        content,
        selectedStarter || undefined,
        projectContext || undefined,
      )
      setCurrentSession(newSession)
      setSessions((prev) => [newSession, ...prev])

      // Simulate AI response
      setTimeout(() => {
        const assistantMessage: ChatMessage = {
          id: `msg-${Date.now()}-assistant`,
          role: 'assistant',
          content: getAIResponse(content, selectedStarter),
          timestamp: new Date().toISOString(),
          starterContext: selectedStarter
            ? { id: selectedStarter.id, name: selectedStarter.name }
            : undefined,
          projectContext: projectContext || undefined,
        }

        setCurrentSession((prev) => {
          if (!prev) return null
          const updatedSession = {
            ...prev,
            messages: [...prev.messages, assistantMessage],
            updatedAt: new Date().toISOString(),
          }
          setSessions((prevSessions) =>
            prevSessions.map((s) => (s.id === prev.id ? updatedSession : s)),
          )
          return updatedSession
        })

        setIsLoading(false)
        setInputValue('')
      }, 1500)
    } else {
      // Add message to existing session
      const userMessage: ChatMessage = {
        id: `msg-${Date.now()}-user`,
        role: 'user',
        content,
        timestamp: new Date().toISOString(),
        starterContext: currentSession.starterContext,
        projectContext: currentSession.projectContext,
      }

      setCurrentSession((prev) => {
        if (!prev) return null
        const updatedSession = {
          ...prev,
          messages: [...prev.messages, userMessage],
          updatedAt: new Date().toISOString(),
        }
        setSessions((prevSessions) =>
          prevSessions.map((s) => (s.id === prev.id ? updatedSession : s)),
        )
        return updatedSession
      })

      // Simulate AI response
      setTimeout(() => {
        const assistantMessage: ChatMessage = {
          id: `msg-${Date.now()}-assistant`,
          role: 'assistant',
          content: getAIResponse(content, selectedStarter),
          timestamp: new Date().toISOString(),
          starterContext: currentSession.starterContext,
          projectContext: currentSession.projectContext,
        }

        setCurrentSession((prev) => {
          if (!prev) return null
          const updatedSession = {
            ...prev,
            messages: [...prev.messages, assistantMessage],
            updatedAt: new Date().toISOString(),
          }
          setSessions((prevSessions) =>
            prevSessions.map((s) => (s.id === prev.id ? updatedSession : s)),
          )
          return updatedSession
        })

        setIsLoading(false)
        setInputValue('')
      }, 1500)
    }
  }

  // Simulate AI response based on starter context
  const getAIResponse = (
    userMessage: string,
    starter: ChatStarter | null,
  ): string => {
    if (starter) {
      switch (starter.id) {
        case 'tech-stack-analyzer':
          return '안녕하세요! Tech Stack & Growth Analyzer입니다. 당신의 GitHub 활동을 분석하여 기술 스택의 성숙도를 평가하고 성장 궤적을 시각화하겠습니다. 어떤 분석을 원하시나요?'
        case 'dev-habit-analyzer':
          return '안녕하세요! Dev Habit & Code Quality Analyzer입니다. 개발 습관과 코드 품질을 분석하여 개선점을 제안하겠습니다. 어떤 부분을 분석해드릴까요?'
        case 'growth-roadmap-advisor':
          return '안녕하세요! Growth Roadmap Advisor입니다. 현재 강점 강화, 약점 보완, 신규 기술 확장의 3가지 방향으로 맞춤형 로드맵을 제시하겠습니다. 어떤 방향에 관심이 있으신가요?'
        case 'deep-dive-challenge':
          return '안녕하세요! Deep Dive Challenge입니다. 현재 사용하는 기술을 깊이 있게 마스터하기 위한 심화 챌린지를 제공하겠습니다. 어떤 기술을 깊이 학습하고 싶으신가요?'
        default:
          return '안녕하세요! 무엇을 도와드릴까요?'
      }
    }
    return `"${userMessage}"에 대한 응답입니다. AI 응답 시뮬레이션 중입니다.`
  }

  const handleStarterClick = (starter: ChatStarter) => {
    setSelectedStarter(starter)
    console.log('Chat starter clicked:', starter)
  }

  const handleQuestionClick = (question: string) => {
    console.log('Suggested question clicked:', question)
    // Send the question as a message with starter context
    sendMessage(question)
  }

  const handleNewChat = () => {
    setCurrentSession(null)
    setSelectedStarter(null)
    setProjectContext(null)
    setSelectedNode(null)
    setInputValue('')
    console.log('New chat started')
  }

  const handleSelectNode = (node: TreeNode) => {
    setSelectedNode(node)
    console.log('Node selected:', node)

    // If it's a session in Logs folder, load it
    const session = sessions.find((s) => s.id === node.id)
    if (session) {
      setCurrentSession(session)
      setSelectedStarter(null)
      setProjectContext(session.projectContext || null)
    } else if (
      node.type === 'chat' &&
      (node.id.startsWith('my-') || node.id.startsWith('archive-'))
    ) {
      // If it's a project node, set project context
      setProjectContext({
        id: node.id,
        name: node.name,
      })
      setCurrentSession(null)
      setSelectedStarter(null)
    }
  }

  const handleSendMessage = () => {
    if (inputValue.trim() && !isLoading) {
      sendMessage(inputValue)
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  return (
    <>
      {/* Chat Sidebar */}
      <ChatSidebar
        data={treeData}
        isCollapsed={isSidebarCollapsed}
        onToggleCollapse={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
        onSelectNode={handleSelectNode}
        onNewChat={handleNewChat}
      />

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="flex items-center justify-between px-8 py-4 border-b border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                SSArchive
              </h1>
              <span className="text-gray-300 dark:text-gray-600">|</span>
              <p className="text-lg font-semibold text-gray-700 dark:text-gray-300">
                프로젝트는 아카이브, 역량은 업그레이드
              </p>
            </div>
            {selectedNode && (
              <span className="text-sm text-gray-600 dark:text-gray-400">
                / {selectedNode.name}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors">
              Model: GPT-5
            </button>
          </div>
        </header>

        {/* Content Area */}
        {currentSession && currentSession.messages.length > 0 ? (
          <ChatMessageList messages={currentSession.messages} />
        ) : (
          <div className="flex-1 overflow-y-auto px-8 py-8">
            <div className="max-w-4xl mx-auto">
              {/* Chat Starters Grid */}
              <StarterGrid
                starters={mockChatStarters}
                onStarterClick={handleStarterClick}
                onQuestionClick={handleQuestionClick}
              />
            </div>
          </div>
        )}

        {/* Bottom Input Area */}
        <footer className="px-8 py-6 border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
          <div className="max-w-4xl mx-auto">
            {/* Loading Indicator */}
            {isLoading && (
              <div className="mb-3 flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                <span>AI가 응답 중입니다</span>
                <div className="flex gap-1">
                  <span
                    className="animate-bounce"
                    style={{ animationDelay: '0ms' }}
                  >
                    .
                  </span>
                  <span
                    className="animate-bounce"
                    style={{ animationDelay: '150ms' }}
                  >
                    .
                  </span>
                  <span
                    className="animate-bounce"
                    style={{ animationDelay: '300ms' }}
                  >
                    .
                  </span>
                </div>
              </div>
            )}

            <div className="flex items-end gap-3">
              {/* Attachment Buttons */}
              <div className="flex items-center gap-2 mb-2">
                <button
                  className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                  aria-label="Add attachment"
                  disabled={isLoading}
                >
                  <MdAttachFile className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                </button>
                <button
                  className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                  aria-label="Add image"
                  disabled={isLoading}
                >
                  <MdImage className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                </button>
                <button
                  className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                  aria-label="Voice input"
                  disabled={isLoading}
                >
                  <MdMic className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                </button>
                <button
                  className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                  aria-label="Suggestions"
                  disabled={isLoading}
                >
                  <MdLightbulb className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                </button>
              </div>

              {/* Input Field */}
              <div className="flex-1 relative">
                <textarea
                  ref={textareaRef}
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="메시지를 입력하세요 (Shift+Enter로 줄바꿈)"
                  rows={3}
                  disabled={isLoading}
                  className="
                    w-full px-4 py-3
                    bg-gray-100 dark:bg-gray-700
                    border border-gray-300 dark:border-gray-600
                    rounded-xl
                    text-gray-900 dark:text-gray-100
                    placeholder-gray-500 dark:placeholder-gray-400
                    focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-600
                    resize-none
                    disabled:opacity-50 disabled:cursor-not-allowed
                  "
                />
              </div>

              {/* Send Button */}
              <button
                onClick={handleSendMessage}
                disabled={isLoading || !inputValue.trim()}
                className="p-3 bg-blue-500 hover:bg-blue-600 text-white rounded-xl transition-colors mb-2 disabled:opacity-50 disabled:cursor-not-allowed"
                aria-label="Send message"
              >
                <MdSend className="w-5 h-5" />
              </button>
            </div>
          </div>
        </footer>
      </main>
    </>
  )
}
