// Common types for SSArchive project

export interface User {
  id: string
  email: string
  name: string
  avatar?: string
  role: 'student' | 'admin'
  createdAt: Date
  updatedAt: Date
}

export interface Project {
  id: string
  name: string
  description: string
  userId: string
  createdAt: Date
  updatedAt: Date
}

export interface ChatMessage {
  id: string
  content: string
  role: 'user' | 'assistant'
  timestamp: Date
  projectId?: string
}

export interface GrowthReport {
  id: string
  userId: string
  projectId: string
  period: string
  metrics: Record<string, number>
  insights: string[]
  createdAt: Date
}

// API response types
export interface ApiResponse<T = any> {
  success: boolean
  data?: T
  error?: string
  message?: string
}

// Theme types
export type Theme = 'light' | 'dark' | 'system'

// Navigation types
export interface NavItem {
  label: string
  href: string
  icon?: React.ComponentType<{ className?: string }>
  badge?: string | number
}
