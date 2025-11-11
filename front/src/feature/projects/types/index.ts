/**
 * Project types for SSArchive
 */

export interface Project {
  id: string
  title: string
  summary: string
  category: string
  cohort: string
  track: string
  tags: string[]
  views: number
  dateISO: string
  isBookmarked?: boolean
}

export interface ProjectDetail extends Project {
  description: string
  background: string
  features: string[]
  mainFeatures?: MainFeature[]
  links?: ProjectLink[]
  region: string
  allTags: string[]
}

export interface MainFeature {
  id: string
  title: string
  description: string
  technologies: string[]
  implementation: string
}

export interface ProjectLink {
  type: 'gitlab' | 'github' | 'demo' | 'presentation' | 'documentation'
  label: string
  url: string
}

export interface ProjectFilterOptions {
  category?: string
  cohort?: string
  track?: string
  search?: string
  tags?: string[]
}
