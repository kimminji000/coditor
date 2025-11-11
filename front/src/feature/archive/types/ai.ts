/**
 * Archive - AI Feature Types
 * 2025-11-06: Type definitions for AI-enhanced features
 */

import type { Project } from './project'

export type SearchMode = 'keyword' | 'ai-question'

export interface FilterRecommendation {
  id: string
  category: 'technology' | 'projectType' | 'duration' | 'teamSize'
  value: string
  label: string
  reason: string
  popularity: number // 0-100
  icon?: string
}

export interface QuickPreset {
  id: string
  label: string
  icon: string
  description: string
  filters: {
    technologies?: string[]
    projectTypes?: string[]
    durations?: string[]
    teamSizes?: string[]
  }
}

export interface AIAnswer {
  question: string
  answer: string
  relatedProjects: Project[]
  loading: boolean
  error: string | null
  timestamp: string
}

export interface AIFeedback {
  projectId: string
  summary: string
  technologiesAnalysis: string
  improvements: string[]
  relatedQuestions: string[]
  loading: boolean
}

export interface SearchHistoryItem {
  id: string
  query: string
  mode: SearchMode
  timestamp: string
  resultsCount: number
}

export interface SmartHint {
  filterId: string
  relatedFilters: {
    id: string
    label: string
    coOccurrence: number // 0-100 percentage
  }[]
}
