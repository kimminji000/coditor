import React, { useState, useRef, useEffect } from 'react'
import {
  MdLightbulb,
  MdAttachFile,
  MdMic,
  MdImage,
  MdSend,
} from 'react-icons/md'

import { ArtifactGenerator } from '../components/ArtifactGenerator'
import { ChatMessageList } from '../components/ChatMessageList'
import { ChatSidebar } from '../components/ChatSidebar'
import { ContextViewer } from '../components/ContextViewer'
import { StarterGrid } from '../components/StarterGrid'
import { mockChatStarters } from '../constants/mockAgents'
import { mockTreeData } from '../constants/mockTreeData'
import { useUserContext } from '../hooks/useUserContext'
import type { ChatStarter } from '../types/agent'
import type { Artifact } from '../types/artifact'
import type { TreeNode } from '../types/chat'
import type { ChatMessage, ChatSession } from '../types/message'
import {
  generateTIL,
  generateTroubleshootingLog,
  generateProjectIdea,
} from '../utils/artifactTemplates'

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
  const [currentArtifact, setCurrentArtifact] = useState<Artifact | null>(null)
  const [showArtifactGenerator, setShowArtifactGenerator] = useState(false)
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  // Load user context for context-aware AI
  const { context: userContext } = useUserContext()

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

  // Sync user context with Context folder in treeData
  useEffect(() => {
    if (!userContext) return

    setTreeData((prevData) => {
      const newData = [...prevData]
      const contextFolder = newData.find((node) => node.id === 'context')

      if (!contextFolder || !contextFolder.children) return newData

      // Helper function to update context file data
      const updateContextFile = (
        children: TreeNode[],
        fileId: string,
        data: unknown,
      ) => {
        const file = children.find((node) => node.id === fileId)
        if (file && file.metadata) {
          file.metadata.contextData = data
        }
      }

      // Update Profile folder
      const profileFolder = contextFolder.children.find(
        (node) => node.id === 'context-profile',
      )
      if (profileFolder && profileFolder.children) {
        updateContextFile(
          profileFolder.children,
          'context-basic-info',
          userContext.profile,
        )
        updateContextFile(
          profileFolder.children,
          'context-tech-stack',
          userContext.profile.tech_stack,
        )
      }

      // Update Activity folder
      const activityFolder = contextFolder.children.find(
        (node) => node.id === 'context-activity',
      )
      if (activityFolder && activityFolder.children) {
        updateContextFile(
          activityFolder.children,
          'context-commits',
          userContext.recent_commits,
        )
        updateContextFile(
          activityFolder.children,
          'context-learning',
          userContext.learning_history,
        )
        updateContextFile(
          activityFolder.children,
          'context-troubleshooting',
          userContext.troubleshooting_patterns,
        )
      }

      // Update Projects folder
      const projectsFolder = contextFolder.children.find(
        (node) => node.id === 'context-projects',
      )
      if (projectsFolder && projectsFolder.children) {
        updateContextFile(
          projectsFolder.children,
          'context-active-projects',
          userContext.project_context.active_projects,
        )
        updateContextFile(
          projectsFolder.children,
          'context-repos',
          userContext.project_context.repos_summary,
        )
      }

      // Update stats.json (root level)
      updateContextFile(contextFolder.children, 'context-stats', userContext.stats)

      return newData
    })
  }, [userContext])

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

  // Simulate AI response based on starter context and user context
  const getAIResponse = (
    userMessage: string,
    starter: ChatStarter | null,
  ): string => {
    if (!userContext) {
      return `[맥락 정보 로딩 중...]\n\n"${userMessage}"에 대한 응답을 준비하겠습니다.`
    }

    if (starter) {
      switch (starter.id) {
        case 'learning':
          return getLearningResponse(userMessage, starter)
        case 'debug':
          return getDebugResponse(userMessage, starter)
        case 'project':
          return getProjectResponse(userMessage, starter)
        default:
          return getDefaultResponse(userMessage)
      }
    }
    return getDefaultResponse(userMessage)
  }

  // Learning dialogue: Context-aware educational response
  const getLearningResponse = (
    userMessage: string,
    starter: ChatStarter,
  ): string => {
    if (!userContext) return ''

    const adoptedTechs = userContext.profile.tech_stack
      .filter((t) => t.proficiency === 'adopt')
      .map((t) => t.name)
    const learningTechs = userContext.profile.tech_stack
      .filter((t) => t.proficiency === 'trial' || t.proficiency === 'assess')
      .map((t) => t.name)
    const recentLearning = userContext.learning_history.slice(0, 2)

    return `${starter.welcomeMessage}

📚 **당신의 학습 맥락 분석**
• 숙련 기술: ${adoptedTechs.join(', ') || '없음'}
• 학습 중인 기술: ${learningTechs.join(', ') || '없음'}
• 최근 학습 주제: ${recentLearning.map((l) => l.topic).join(', ') || '없음'}
• 학습 세션: 총 ${userContext.stats.total_learning_sessions}회

💬 **질문**: "${userMessage}"

🤖 **맥락 기반 답변** (시뮬레이션):
당신은 ${userContext.profile.level === 'mid' ? '중급' : '초급'} ${userContext.profile.role === 'fullstack' ? '풀스택' : '프론트엔드'} 개발자로, ${adoptedTechs[0] || 'JavaScript'}에 능숙하시네요.

${recentLearning.length > 0 ? `최근 "${recentLearning[0].topic}"을 학습하셨는데, 오늘 질문과 연관성이 높습니다.` : ''}

[TODO: Backend AI 연동] 실제로는 GPT-5가 당신의 코드 스타일, 최근 커밋, 과거 학습 기록을 분석하여 맞춤형 설명을 제공합니다.

📝 **이 대화 후 자동 생성 예정**:
✓ TIL 문서 (GitHub에 커밋)
✓ 학습 개념 정리
✓ 코드 예제 아카이브`
  }

  // Debug dialogue: Context-aware troubleshooting response
  const getDebugResponse = (
    userMessage: string,
    starter: ChatStarter,
  ): string => {
    if (!userContext) return ''

    const recentErrors = userContext.troubleshooting_patterns.slice(0, 2)
    const recentCommits = userContext.recent_commits.slice(0, 3)
    const relatedError = recentErrors.find(
      (e) =>
        userMessage.toLowerCase().includes(e.error_type.toLowerCase()) ||
        userMessage.toLowerCase().includes('error') ||
        userMessage.toLowerCase().includes('bug'),
    )

    return `${starter.welcomeMessage}

🔍 **당신의 디버깅 맥락 분석**
• 해결한 문제: 총 ${userContext.stats.total_problems_solved}개
• 최근 커밋: ${recentCommits.map((c) => c.category).join(', ')}
• 자주 마주친 에러: ${recentErrors.map((e) => e.error_type).join(', ') || '없음'}
${relatedError ? `• 유사 경험: "${relatedError.error_type}" (${relatedError.resolution_time_minutes}분 소요)` : ''}

⚠️ **에러 내용**: "${userMessage}"

🤖 **맥락 기반 분석** (시뮬레이션):
${relatedError ? `과거에 "${relatedError.error_type}"를 경험하셨네요. 당시 해결 방법: "${relatedError.solution_applied}"` : '새로운 유형의 에러입니다.'}

최근 "${recentCommits[0]?.message || '커밋 없음'}" 커밋과 관련이 있을 수 있습니다.
변경된 파일: ${recentCommits[0]?.files_changed.join(', ') || '없음'}

[TODO: Backend AI 연동] 실제로는 GPT-5가 당신의 과거 에러 패턴, 최근 코드 변경 내역, diff 분석을 통해 정확한 원인과 해결책을 제시합니다.

📝 **이 대화 후 자동 생성 예정**:
✓ Troubleshooting Log (GitHub에 커밋)
✓ 에러 원인 분석 문서
✓ 재발 방지 체크리스트`
  }

  // Project dialogue: Context-aware project planning response
  const getProjectResponse = (
    userMessage: string,
    starter: ChatStarter,
  ): string => {
    if (!userContext) return ''

    const activeProjects = userContext.project_context.active_projects
    const mainTechs = userContext.profile.tech_stack
      .filter((t) => t.proficiency === 'adopt')
      .slice(0, 3)
    const totalProjects = userContext.stats.total_projects_planned

    return `${starter.welcomeMessage}

🚀 **당신의 프로젝트 맥락 분석**
• 활성 프로젝트: ${activeProjects.map((p) => p.name).join(', ') || '없음'}
• 주력 기술: ${mainTechs.map((t) => t.name).join(', ')}
• 지금까지 기획한 프로젝트: ${totalProjects}개
• 기여 연속 일수: ${userContext.project_context.contribution_streak}일

💡 **프로젝트 아이디어**: "${userMessage}"

🤖 **맥락 기반 제안** (시뮬레이션):
당신은 ${mainTechs.map((t) => t.name).join(', ')}에 능숙하므로, 이 기술 스택으로 구현 가능합니다.

${activeProjects.length > 0 ? `현재 진행 중인 "${activeProjects[0].name}" 프로젝트와 시너지를 낼 수 있습니다.` : ''}

과거 프로젝트에서 마주친 도전 과제:
${activeProjects[0]?.challenges_faced.slice(0, 2).map((c) => `• ${c}`).join('\n') || '• 없음'}

[TODO: Backend AI 연동] 실제로는 GPT-5가 당신의 기존 프로젝트, 강점 기술, GitHub 활동을 분석하여 실현 가능한 MVP 기획을 제시합니다.

📝 **이 대화 후 자동 생성 예정**:
✓ Project Idea 문서 (GitHub에 커밋)
✓ 기술 스택 추천
✓ MVP 단계별 계획`
  }

  // Default response for general queries
  const getDefaultResponse = (userMessage: string): string => {
    if (!userContext) return `"${userMessage}"에 대한 응답입니다.`

    const mainTech = userContext.profile.tech_stack[0]?.name || 'JavaScript'
    const recentCommit = userContext.recent_commits[0]

    return `안녕하세요! 👋

📊 **당신의 개발 현황**
• ${userContext.profile.role === 'fullstack' ? '풀스택' : '프론트엔드'} 개발자 (${userContext.profile.level === 'mid' ? '중급' : '초급'})
• 주력 기술: ${mainTech}
• 최근 활동: ${recentCommit?.message || '없음'}
• 활동 기간: ${userContext.stats.active_since}부터

💬 **질문**: "${userMessage}"

🤖 [AI 응답 시뮬레이션 중 - Backend 연동 필요]

무엇을 도와드릴까요? 학습, 디버깅, 프로젝트 기획 중 원하시는 대화 유형을 선택해주세요.`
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

  // Generate artifact based on dialogue type
  const handleGenerateArtifact = () => {
    if (!currentSession || !userContext) return

    const messages = currentSession.messages
    if (messages.length < 2) return // Need at least 1 user + 1 assistant message

    const userMessage = messages.find((m) => m.role === 'user')?.content || ''
    const aiResponse =
      messages.find((m) => m.role === 'assistant')?.content || ''

    let artifact: Artifact

    if (selectedStarter?.id === 'learning') {
      artifact = generateTIL(currentSession.id, userMessage, aiResponse, userContext)
    } else if (selectedStarter?.id === 'debug') {
      artifact = generateTroubleshootingLog(
        currentSession.id,
        userMessage,
        aiResponse,
        userContext,
      )
    } else if (selectedStarter?.id === 'project') {
      artifact = generateProjectIdea(
        currentSession.id,
        userMessage,
        aiResponse,
        userContext,
      )
    } else {
      // Default to TIL for general conversations
      artifact = generateTIL(currentSession.id, userMessage, aiResponse, userContext)
    }

    setCurrentArtifact(artifact)
    setShowArtifactGenerator(true)
  }

  // Simulate GitHub save (실제로는 Backend API 호출)
  const handleSaveToGitHub = async (artifact: Artifact): Promise<void> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        // Simulate GitHub commit
        const mockGitHubUrl = `https://github.com/${userContext?.profile.github_username}/til/${artifact.type}/${artifact.id}.md`

        // Update artifact with GitHub URL
        if (currentArtifact) {
          setCurrentArtifact({
            ...currentArtifact,
            github_saved: true,
            github_url: mockGitHubUrl,
          })
        }

        console.log('[GitHub Save Simulation]', {
          artifact_type: artifact.type,
          title: artifact.title,
          github_url: mockGitHubUrl,
          message: 'Backend 연동 시 실제 GitHub API를 통해 커밋됩니다.',
        })

        resolve()
      }, 2000) // 2초 시뮬레이션
    })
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
        {selectedNode?.type === 'context-file' ? (
          <ContextViewer
            fileName={selectedNode.name}
            data={selectedNode.metadata?.contextData}
            contextType={selectedNode.metadata?.contextType}
          />
        ) : currentSession && currentSession.messages.length > 0 ? (
          <div className="flex-1 flex flex-col overflow-hidden">
            {/* Context Indicator */}
            {selectedStarter && userContext && (
              <div className="px-8 py-3 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-gray-800 dark:to-gray-800 border-b border-blue-200 dark:border-gray-700">
                <div className="max-w-4xl mx-auto flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      🧠 대화 맥락:
                    </span>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="px-2 py-1 bg-white dark:bg-gray-700 rounded text-xs font-medium text-gray-700 dark:text-gray-300 border border-blue-200 dark:border-gray-600">
                        {userContext.profile.role === 'fullstack' ? '풀스택' : '프론트엔드'} {userContext.profile.level === 'mid' ? '중급' : '초급'}
                      </span>
                      <span className="px-2 py-1 bg-white dark:bg-gray-700 rounded text-xs font-medium text-gray-700 dark:text-gray-300 border border-blue-200 dark:border-gray-600">
                        {userContext.profile.tech_stack.filter((t) => t.proficiency === 'adopt').length}개 숙련 기술
                      </span>
                      <span className="px-2 py-1 bg-white dark:bg-gray-700 rounded text-xs font-medium text-gray-700 dark:text-gray-300 border border-blue-200 dark:border-gray-600">
                        {userContext.recent_commits.length}개 최근 커밋
                      </span>
                      {selectedStarter.id === 'learning' && (
                        <span className="px-2 py-1 bg-blue-100 dark:bg-blue-900 rounded text-xs font-medium text-blue-700 dark:text-blue-300">
                          📚 학습 모드
                        </span>
                      )}
                      {selectedStarter.id === 'debug' && (
                        <span className="px-2 py-1 bg-red-100 dark:bg-red-900 rounded text-xs font-medium text-red-700 dark:text-red-300">
                          🔍 디버깅 모드
                        </span>
                      )}
                      {selectedStarter.id === 'project' && (
                        <span className="px-2 py-1 bg-green-100 dark:bg-green-900 rounded text-xs font-medium text-green-700 dark:text-green-300">
                          💡 프로젝트 모드
                        </span>
                      )}
                    </div>
                  </div>
                  <button
                    onClick={handleNewChat}
                    className="flex items-center gap-2 px-3 py-1.5 text-xs font-medium text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200 transition-colors"
                  >
                    대화 종료
                  </button>
                </div>
              </div>
            )}

            <ChatMessageList messages={currentSession.messages} />

            {/* Artifact Generation Button */}
            {selectedStarter && currentSession.messages.length >= 2 && (
              <div className="px-8 py-4 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900">
                <div className="max-w-4xl mx-auto">
                  <button
                    onClick={handleGenerateArtifact}
                    className="w-full flex items-center justify-center gap-3 px-6 py-4 rounded-xl font-medium text-white transition-all hover:shadow-lg"
                    style={{
                      backgroundColor:
                        selectedStarter.id === 'learning'
                          ? '#296CF2'
                          : selectedStarter.id === 'debug'
                            ? '#DC2626'
                            : '#10B981',
                    }}
                  >
                    <span className="text-2xl">
                      {selectedStarter.id === 'learning'
                        ? '📚'
                        : selectedStarter.id === 'debug'
                          ? '🔍'
                          : '💡'}
                    </span>
                    <span>
                      {selectedStarter.id === 'learning'
                        ? 'TIL 문서 생성하기'
                        : selectedStarter.id === 'debug'
                          ? 'Troubleshooting Log 생성하기'
                          : 'Project Idea 문서 생성하기'}
                    </span>
                  </button>
                  <p className="text-xs text-center text-gray-500 dark:text-gray-400 mt-2">
                    이 대화를 바탕으로 자동 생성된 문서를 GitHub에 저장할 수 있습니다
                  </p>
                </div>
              </div>
            )}
          </div>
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

      {/* Artifact Generator Modal */}
      {showArtifactGenerator && currentArtifact && (
        <ArtifactGenerator
          artifact={currentArtifact}
          onClose={() => setShowArtifactGenerator(false)}
          onSaveToGitHub={handleSaveToGitHub}
        />
      )}
    </>
  )
}
