/**
 * Archive V2 - Project Type Definitions
 * 2025-11-06: New type system for rebuilt archive interface
 */

export type ProjectType =
  | 'web-app'
  | 'mobile'
  | 'ai-agent'
  | 'data-viz'
  | 'iot'
  | 'game'
  | 'blockchain'
  | 'other'

export type CompletionStatus = 'in-progress' | 'completed' | 'improving'

export type Duration = '1-week' | '2-weeks' | '4-weeks' | '8-weeks-plus'

export type TeamSize = '1' | '2-3' | '4-5' | '6-plus'

export interface Technology {
  id: string
  name: string
  category: 'frontend' | 'backend' | 'database' | 'devops' | 'ai-ml' | 'other'
}

export type ProjectSource = 'github' | 'ssafy' | 'unknown'

export interface Author {
  id: string
  name: string
  initials: string
  avatar?: string
}

export interface Project {
  id: string
  title: string
  description: string
  technologies: Technology[]
  projectType: ProjectType
  duration: Duration
  teamSize: TeamSize
  completionStatus: CompletionStatus
  imageUrl?: string
  thumbnailUrl?: string
  author: Author
  source: ProjectSource // GitHub, SSAFY, or unknown
  createdAt: string
  updatedAt: string
  viewCount: number
  bookmarkCount: number
}

export interface FilterState {
  technologies: string[]
  projectTypes: ProjectType[]
  durations: Duration[]
  teamSizes: TeamSize[]
  searchQuery: string
}

export interface FilterCategory {
  id: string
  label: string
  labelKey: string // for i18n
  items: FilterItem[]
  expanded: boolean
}

export interface FilterItem {
  id: string
  label: string
  labelKey: string // for i18n
  value: string
  count?: number
  checked: boolean
}

// Project Detail Types (for detail pages)
export interface ProjectLink {
  type: 'gitlab' | 'github' | 'demo' | 'youtube' | 'documentation'
  label: string
  url: string
}

export interface ProjectFeature {
  id: string
  title: string
  description: string
  technologies: string[]
  implementation: string
}

export interface ProjectDetail extends Project {
  detailedDescription: string // Extended detailed description
  background: string // Project planning background
  features: string[] // Feature highlights (3-5 bullet points)
  links: ProjectLink[] // External links (GitLab, GitHub, demo, etc.)
  mainFeatures: ProjectFeature[] // Detailed main features with implementation
  allTags: string[] // All technology tags for expandable display
}
