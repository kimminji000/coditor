import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { ChatSession, ChatMessage } from '../types/chat'
import { mockChatSessions } from '../constants/mockChats'

/**
 * Chat Store State Interface
 */
interface ChatState {
  /**
   * All chat sessions
   */
  sessions: ChatSession[]

  /**
   * Currently active session
   */
  currentSession: ChatSession | null

  /**
   * Streaming state
   */
  isStreaming: boolean

  /**
   * Loading state
   */
  isLoading: boolean

  /**
   * Create a new chat session
   */
  createSession: (projectId?: string, projectName?: string) => ChatSession

  /**
   * Select a session by ID
   */
  selectSession: (sessionId: string) => void

  /**
   * Send a message and get response
   */
  sendMessage: (content: string) => Promise<void>

  /**
   * Stream a message response
   */
  streamMessage: (content: string) => Promise<void>

  /**
   * Delete a session
   */
  deleteSession: (sessionId: string) => void

  /**
   * Clear all chat history
   */
  clearHistory: () => void

  /**
   * Stop streaming response
   */
  stopStreaming: () => void

  /**
   * Get current session messages
   */
  getCurrentMessages: () => ChatMessage[]

  /**
   * Get sessions for a specific project
   */
  getSessionsByProject: (projectId: string) => ChatSession[]
}

/**
 * Generate a unique ID
 */
const generateId = (prefix: string): string => {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`
}

/**
 * Mock API response delay
 */
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

/**
 * Mock AI response generator
 */
const generateMockResponse = (userMessage: string): string => {
  const responses = [
    `이해했습니다. "${userMessage}"에 대해 분석해보겠습니다.\n\n주요 포인트는 다음과 같습니다:\n- 첫 번째 고려사항\n- 두 번째 고려사항\n- 세 번째 고려사항\n\n더 궁금한 점이 있으시면 말씀해주세요!`,
    `좋은 질문입니다!\n\n## 분석 결과\n\n코드를 검토한 결과 다음과 같은 개선점을 발견했습니다:\n\n\`\`\`typescript\n// 개선 전\nconst data = await fetch('/api/data')\n\n// 개선 후\ntry {\n  const data = await fetch('/api/data')\n  if (!data.ok) throw new Error('Failed to fetch')\n} catch (error) {\n  console.error(error)\n}\n\`\`\`\n\n이렇게 수정하면 더 안정적인 코드가 됩니다.`,
    `말씀하신 내용을 바탕으로 제안드립니다:\n\n### 추천 방법\n1. 첫 번째 단계\n2. 두 번째 단계\n3. 세 번째 단계\n\n각 단계를 차근차근 진행해보세요!`,
  ]

  return responses[Math.floor(Math.random() * responses.length)]
}

/**
 * Mock streaming response generator
 */
const streamMockResponse = async (
  onChunk: (chunk: string) => void,
  onDone: () => void
): Promise<void> => {
  const fullResponse = `스트리밍 응답을 생성중입니다...\n\n이렇게 청크 단위로 메시지가 전달됩니다.\n\n## 코드 예시\n\n\`\`\`typescript\nconst handleStream = async () => {\n  for await (const chunk of stream) {\n    console.log(chunk)\n  }\n}\n\`\`\`\n\n실시간으로 응답을 받아볼 수 있습니다!`

  const chunks = fullResponse.split('')

  for (const char of chunks) {
    await delay(20)
    onChunk(char)
  }

  onDone()
}

/**
 * Chat Store
 * Manages chat sessions and messages
 */
export const useChatStore = create<ChatState>()(
  persist(
    (set, get) => ({
      sessions: mockChatSessions,
      currentSession: null,
      isStreaming: false,
      isLoading: false,

      createSession: (projectId?: string, projectName?: string) => {
        const sessionId = generateId('session')
        const now = new Date().toISOString()

        const newSession: ChatSession = {
          id: sessionId,
          projectId,
          title: projectName ? `${projectName} 대화` : '일반 대화',
          messages: projectId
            ? [
                {
                  id: generateId('msg'),
                  sessionId,
                  role: 'system',
                  content: `${projectName} 프로젝트에 대해 도움을 드리겠습니다.`,
                  timestamp: now,
                  metadata: {
                    projectId,
                    projectName,
                  },
                },
              ]
            : [],
          createdAt: now,
          updatedAt: now,
        }

        set((state) => ({
          sessions: [newSession, ...state.sessions].slice(0, 10), // Keep only last 10 sessions
          currentSession: newSession,
        }))

        return newSession
      },

      selectSession: (sessionId: string) => {
        const session = get().sessions.find((s) => s.id === sessionId)
        if (session) {
          set({ currentSession: session })
        }
      },

      sendMessage: async (content: string) => {
        const { currentSession } = get()
        if (!currentSession) return

        set({ isLoading: true })

        try {
          // Add user message
          const userMessageId = generateId('msg')
          const userMessage: ChatMessage = {
            id: userMessageId,
            sessionId: currentSession.id,
            role: 'user',
            content,
            timestamp: new Date().toISOString(),
            metadata: currentSession.projectId
              ? {
                  projectId: currentSession.projectId,
                  projectName: currentSession.title,
                }
              : undefined,
          }

          const updatedSession = {
            ...currentSession,
            messages: [...currentSession.messages, userMessage],
            updatedAt: new Date().toISOString(),
          }

          set((state) => ({
            sessions: state.sessions.map((s) =>
              s.id === currentSession.id ? updatedSession : s
            ),
            currentSession: updatedSession,
          }))

          // Simulate API call
          await delay(1000)

          // Add assistant message
          const assistantMessageId = generateId('msg')
          const assistantMessage: ChatMessage = {
            id: assistantMessageId,
            sessionId: currentSession.id,
            role: 'assistant',
            content: generateMockResponse(content),
            timestamp: new Date().toISOString(),
            metadata: currentSession.projectId
              ? {
                  projectId: currentSession.projectId,
                  projectName: currentSession.title,
                }
              : undefined,
          }

          const finalSession = {
            ...updatedSession,
            messages: [...updatedSession.messages, assistantMessage],
            updatedAt: new Date().toISOString(),
          }

          set((state) => ({
            sessions: state.sessions.map((s) =>
              s.id === currentSession.id ? finalSession : s
            ),
            currentSession: finalSession,
            isLoading: false,
          }))
        } catch (error) {
          console.error('Failed to send message:', error)
          set({ isLoading: false })
        }
      },

      streamMessage: async (content: string) => {
        const { currentSession } = get()
        if (!currentSession) return

        set({ isStreaming: true, isLoading: true })

        try {
          // Add user message
          const userMessageId = generateId('msg')
          const userMessage: ChatMessage = {
            id: userMessageId,
            sessionId: currentSession.id,
            role: 'user',
            content,
            timestamp: new Date().toISOString(),
          }

          let updatedSession = {
            ...currentSession,
            messages: [...currentSession.messages, userMessage],
            updatedAt: new Date().toISOString(),
          }

          set((state) => ({
            sessions: state.sessions.map((s) =>
              s.id === currentSession.id ? updatedSession : s
            ),
            currentSession: updatedSession,
            isLoading: false,
          }))

          // Add streaming assistant message
          const assistantMessageId = generateId('msg')
          let streamingContent = ''

          const assistantMessage: ChatMessage = {
            id: assistantMessageId,
            sessionId: currentSession.id,
            role: 'assistant',
            content: '',
            timestamp: new Date().toISOString(),
            isStreaming: true,
          }

          updatedSession = {
            ...updatedSession,
            messages: [...updatedSession.messages, assistantMessage],
          }

          set((state) => ({
            sessions: state.sessions.map((s) =>
              s.id === currentSession.id ? updatedSession : s
            ),
            currentSession: updatedSession,
          }))

          // Stream response
          await streamMockResponse(
            (chunk) => {
              if (!get().isStreaming) return

              streamingContent += chunk

              const currentState = get()
              if (!currentState.currentSession) return

              const updatedMessages = currentState.currentSession.messages.map((msg) =>
                msg.id === assistantMessageId
                  ? { ...msg, content: streamingContent }
                  : msg
              )

              const newSession = {
                ...currentState.currentSession,
                messages: updatedMessages,
                updatedAt: new Date().toISOString(),
              }

              set((state) => ({
                sessions: state.sessions.map((s) =>
                  s.id === currentState.currentSession?.id ? newSession : s
                ),
                currentSession: newSession,
              }))
            },
            () => {
              const currentState = get()
              if (!currentState.currentSession) return

              const updatedMessages = currentState.currentSession.messages.map((msg) =>
                msg.id === assistantMessageId
                  ? { ...msg, isStreaming: false }
                  : msg
              )

              const finalSession = {
                ...currentState.currentSession,
                messages: updatedMessages,
                updatedAt: new Date().toISOString(),
              }

              set((state) => ({
                sessions: state.sessions.map((s) =>
                  s.id === currentState.currentSession?.id ? finalSession : s
                ),
                currentSession: finalSession,
                isStreaming: false,
              }))
            }
          )
        } catch (error) {
          console.error('Failed to stream message:', error)
          set({ isStreaming: false, isLoading: false })
        }
      },

      stopStreaming: () => {
        set({ isStreaming: false })
      },

      deleteSession: (sessionId: string) => {
        set((state) => ({
          sessions: state.sessions.filter((s) => s.id !== sessionId),
          currentSession:
            state.currentSession?.id === sessionId ? null : state.currentSession,
        }))
      },

      clearHistory: () => {
        set({
          sessions: [],
          currentSession: null,
        })
      },

      getCurrentMessages: () => {
        return get().currentSession?.messages || []
      },

      getSessionsByProject: (projectId: string) => {
        return get().sessions.filter((s) => s.projectId === projectId)
      },
    }),
    {
      name: 'chat_storage',
      partialize: (state) => ({
        sessions: state.sessions,
      }),
    }
  )
)

export default useChatStore
