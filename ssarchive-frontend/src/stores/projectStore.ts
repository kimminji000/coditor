import { create } from 'zustand'
import type {
  Project,
  ProjectFilters,
  ProjectSortBy,
  SortOrder,
} from '../types/project'
import { mockProjects, getAllTechStacks, getAllLanguages } from '../constants/mockProjects'

/**
 * Project Store State Interface
 */
interface ProjectState {
  /**
   * All projects
   */
  projects: Project[]

  /**
   * Filtered and sorted projects
   */
  filteredProjects: Project[]

  /**
   * Currently selected project
   */
  selectedProject: Project | null

  /**
   * Loading state
   */
  isLoading: boolean

  /**
   * Error message
   */
  error: string | null

  /**
   * Active filters
   */
  filters: ProjectFilters

  /**
   * Sort field
   */
  sortBy: ProjectSortBy

  /**
   * Sort order
   */
  sortOrder: SortOrder

  /**
   * Fetch all projects
   */
  fetchProjects: () => Promise<void>

  /**
   * Select a project by ID
   */
  selectProject: (projectId: string) => void

  /**
   * Update filters
   */
  updateFilters: (filters: Partial<ProjectFilters>) => void

  /**
   * Clear all filters
   */
  clearFilters: () => void

  /**
   * Set sorting
   */
  setSorting: (sortBy: ProjectSortBy, order: SortOrder) => void

  /**
   * Sync a specific project
   */
  syncProject: (projectId: string) => Promise<void>

  /**
   * Get available tech stacks
   */
  getAvailableTechStacks: () => string[]

  /**
   * Get available languages
   */
  getAvailableLanguages: () => string[]
}

/**
 * Default filters
 */
const defaultFilters: ProjectFilters = {
  search: '',
  techStack: [],
  status: [],
  languages: [],
  dateRange: undefined,
}

/**
 * Filter projects based on active filters
 */
const filterProjects = (
  projects: Project[],
  filters: ProjectFilters
): Project[] => {
  return projects.filter((project) => {
    // Search filter
    if (filters.search) {
      const searchLower = filters.search.toLowerCase()
      const matchesSearch =
        project.name.toLowerCase().includes(searchLower) ||
        project.description?.toLowerCase().includes(searchLower) ||
        false
      if (!matchesSearch) return false
    }

    // Tech stack filter
    if (filters.techStack.length > 0) {
      const hasAllTech = filters.techStack.every((tech) =>
        project.techStack.includes(tech)
      )
      if (!hasAllTech) return false
    }

    // Status filter
    if (filters.status.length > 0) {
      if (!filters.status.includes(project.status)) return false
    }

    // Languages filter
    if (filters.languages.length > 0) {
      if (!filters.languages.includes(project.language)) return false
    }

    // Date range filter
    if (filters.dateRange && project.lastCommitAt) {
      const commitDate = new Date(project.lastCommitAt)
      const startDate = new Date(filters.dateRange.start)
      const endDate = new Date(filters.dateRange.end)
      if (commitDate < startDate || commitDate > endDate) return false
    }

    return true
  })
}

/**
 * Sort projects
 */
const sortProjects = (
  projects: Project[],
  sortBy: ProjectSortBy,
  order: SortOrder
): Project[] => {
  const sorted = [...projects].sort((a, b) => {
    let comparison = 0

    switch (sortBy) {
      case 'name':
        comparison = a.name.localeCompare(b.name)
        break
      case 'updated':
        comparison =
          new Date(a.updatedAt).getTime() - new Date(b.updatedAt).getTime()
        break
      case 'created':
        comparison =
          new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
        break
      case 'stars':
        comparison = a.starCount - b.starCount
        break
      case 'quality':
        comparison = (a.qualityScore || 0) - (b.qualityScore || 0)
        break
    }

    return order === 'asc' ? comparison : -comparison
  })

  return sorted
}

/**
 * Project Store
 * Manages project list, filters, and selection
 */
export const useProjectStore = create<ProjectState>((set, get) => ({
  projects: [],
  filteredProjects: [],
  selectedProject: null,
  isLoading: false,
  error: null,
  filters: defaultFilters,
  sortBy: 'updated',
  sortOrder: 'desc',

  fetchProjects: async () => {
    set({ isLoading: true, error: null })
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 500))

      const projects = mockProjects
      const { filters, sortBy, sortOrder } = get()

      const filtered = filterProjects(projects, filters)
      const sorted = sortProjects(filtered, sortBy, sortOrder)

      set({
        projects,
        filteredProjects: sorted,
        isLoading: false,
      })
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : 'Failed to fetch projects',
        isLoading: false,
      })
    }
  },

  selectProject: (projectId: string) => {
    const project = get().projects.find((p) => p.id === projectId)
    set({ selectedProject: project || null })
  },

  updateFilters: (newFilters: Partial<ProjectFilters>) => {
    const filters = { ...get().filters, ...newFilters }
    const { projects, sortBy, sortOrder } = get()

    const filtered = filterProjects(projects, filters)
    const sorted = sortProjects(filtered, sortBy, sortOrder)

    set({ filters, filteredProjects: sorted })
  },

  clearFilters: () => {
    const { projects, sortBy, sortOrder } = get()
    const sorted = sortProjects(projects, sortBy, sortOrder)

    set({
      filters: defaultFilters,
      filteredProjects: sorted,
    })
  },

  setSorting: (sortBy: ProjectSortBy, order: SortOrder) => {
    const { filteredProjects } = get()
    const sorted = sortProjects(filteredProjects, sortBy, order)

    set({
      sortBy,
      sortOrder: order,
      filteredProjects: sorted,
    })
  },

  syncProject: async (projectId: string) => {
    // Mock sync implementation
    await new Promise((resolve) => setTimeout(resolve, 1000))
    console.log(`Synced project: ${projectId}`)
  },

  getAvailableTechStacks: () => {
    return getAllTechStacks()
  },

  getAvailableLanguages: () => {
    return getAllLanguages()
  },
}))

export default useProjectStore
