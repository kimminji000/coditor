/**
 * Archive - AI State Store
 * 2025-11-06: Zustand store for AI features
 */

import { create } from 'zustand'

import type {
  AIAnswer,
  AIFeedback,
  FilterRecommendation,
  SearchHistoryItem,
  SearchMode,
  SmartHint,
} from '../types/ai'
import type { Project } from '../types/project'

interface AIState {
  // Search mode
  searchMode: SearchMode
  setSearchMode: (mode: SearchMode) => void

  // AI recommendations
  recommendations: FilterRecommendation[]
  setRecommendations: (recs: FilterRecommendation[]) => void

  // Quick presets
  activePreset: string | null
  setActivePreset: (presetId: string | null) => void

  // AI Q&A
  aiAnswer: AIAnswer | null
  setAIAnswer: (answer: AIAnswer | null) => void
  askAIQuestion: (question: string) => Promise<void>

  // AI feedback
  aiFeedback: Record<string, AIFeedback>
  getAIFeedback: (projectId: string) => Promise<void>

  // Similar projects
  similarProjects: Record<string, Project[]>
  getSimilarProjects: (projectId: string) => Promise<void>

  // Search history
  searchHistory: SearchHistoryItem[]
  addToHistory: (item: Omit<SearchHistoryItem, 'id' | 'timestamp'>) => void
  clearHistory: () => void

  // Smart hints
  smartHints: Record<string, SmartHint>
  getSmartHint: (filterId: string) => SmartHint | null

  // AI enabled state
  aiEnabled: boolean
  setAIEnabled: (enabled: boolean) => void
}

export const useAIStore = create<AIState>((set, get) => ({
  // Initial state
  searchMode: 'keyword',
  recommendations: [],
  activePreset: null,
  aiAnswer: null,
  aiFeedback: {},
  similarProjects: {},
  searchHistory: [],
  smartHints: {},
  aiEnabled: true,

  // Actions
  setSearchMode: (mode) => set({ searchMode: mode }),

  setRecommendations: (recs) => set({ recommendations: recs }),

  setActivePreset: (presetId) => set({ activePreset: presetId }),

  setAIAnswer: (answer) => set({ aiAnswer: answer }),

  askAIQuestion: async (question) => {
    set({
      aiAnswer: {
        question,
        answer: '',
        relatedProjects: [],
        loading: true,
        error: null,
        timestamp: new Date().toISOString(),
      },
    })

    try {
      // Simulate AI API call
      await new Promise((resolve) => setTimeout(resolve, 800))

      // Mock AI response
      const mockAnswer = `Based on your question "${question}", I found several relevant projects. These projects match your criteria and demonstrate excellent implementation patterns.`

      set({
        aiAnswer: {
          question,
          answer: mockAnswer,
          relatedProjects: [],
          loading: false,
          error: null,
          timestamp: new Date().toISOString(),
        },
      })
    } catch (error) {
      set({
        aiAnswer: {
          question,
          answer: '',
          relatedProjects: [],
          loading: false,
          error: error instanceof Error ? error.message : 'Unknown error',
          timestamp: new Date().toISOString(),
        },
      })
    }
  },

  getAIFeedback: async (projectId) => {
    const currentFeedback = get().aiFeedback[projectId]
    if (currentFeedback && !currentFeedback.loading) return

    set({
      aiFeedback: {
        ...get().aiFeedback,
        [projectId]: {
          projectId,
          summary: '',
          technologiesAnalysis: '',
          improvements: [],
          relatedQuestions: [],
          loading: true,
        },
      },
    })

    try {
      // Simulate AI API call
      await new Promise((resolve) => setTimeout(resolve, 600))

      set({
        aiFeedback: {
          ...get().aiFeedback,
          [projectId]: {
            projectId,
            summary:
              'This project demonstrates strong technical implementation with modern best practices.',
            technologiesAnalysis:
              'The technology stack is well-chosen for the project scope and requirements.',
            improvements: [
              'Consider adding comprehensive unit tests',
              'Implement error boundary for better error handling',
              'Add performance monitoring',
            ],
            relatedQuestions: [
              'What deployment strategy was used?',
              'How is state management handled?',
              'What testing framework is utilized?',
            ],
            loading: false,
          },
        },
      })
    } catch (error) {
      console.error('Failed to get AI feedback:', error)
    }
  },

  getSimilarProjects: async (projectId) => {
    if (get().similarProjects[projectId]) return

    try {
      // Simulate AI API call
      await new Promise((resolve) => setTimeout(resolve, 500))

      // Mock similar projects (would be populated by actual recommendation engine)
      set({
        similarProjects: {
          ...get().similarProjects,
          [projectId]: [],
        },
      })
    } catch (error) {
      console.error('Failed to get similar projects:', error)
    }
  },

  addToHistory: (item) => {
    const newItem: SearchHistoryItem = {
      ...item,
      id: `history-${Date.now()}`,
      timestamp: new Date().toISOString(),
    }

    set({
      searchHistory: [newItem, ...get().searchHistory.slice(0, 7)], // Keep last 8
    })
  },

  clearHistory: () => set({ searchHistory: [] }),

  getSmartHint: (filterId) => {
    return get().smartHints[filterId] || null
  },

  setAIEnabled: (enabled) => set({ aiEnabled: enabled }),
}))
