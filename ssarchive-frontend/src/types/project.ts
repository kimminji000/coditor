/**
 * Project Types
 * Type definitions for project data and filters
 */

/**
 * Project interface
 */
export interface Project {
  /**
   * Unique project ID
   */
  id: string

  /**
   * Project name
   */
  name: string

  /**
   * Project description
   */
  description?: string

  /**
   * GitHub repository URL
   */
  url: string

  /**
   * GitHub repository ID
   */
  githubRepoId: string

  /**
   * Whether the repository is public
   */
  isPublic: boolean

  /**
   * Number of stars
   */
  starCount: number

  /**
   * Number of forks
   */
  forkCount: number

  /**
   * Primary language
   */
  language: string

  /**
   * Language distribution (language: percentage)
   */
  languages: Record<string, number>

  /**
   * Project status
   */
  status: 'active' | 'archived' | 'error'

  /**
   * Last synced timestamp
   */
  lastSyncedAt?: string

  /**
   * Last commit timestamp
   */
  lastCommitAt?: string

  /**
   * Code quality score (0-100)
   */
  qualityScore?: number

  /**
   * Technology stack
   */
  techStack: string[]

  /**
   * Created timestamp
   */
  createdAt: string

  /**
   * Updated timestamp
   */
  updatedAt: string
}

/**
 * Project filters
 */
export interface ProjectFilters {
  /**
   * Search query
   */
  search: string

  /**
   * Technology stack filter
   */
  techStack: string[]

  /**
   * Status filter
   */
  status: ('active' | 'archived' | 'error')[]

  /**
   * Languages filter
   */
  languages: string[]

  /**
   * Date range filter
   */
  dateRange?: {
    start: string
    end: string
  }
}

/**
 * Sort options
 */
export type ProjectSortBy =
  | 'name'
  | 'updated'
  | 'created'
  | 'stars'
  | 'quality'

/**
 * Sort order
 */
export type SortOrder = 'asc' | 'desc'
