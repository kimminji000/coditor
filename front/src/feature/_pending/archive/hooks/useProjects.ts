/**
 * Archive V2 - useProjects Hook
 * 2025-11-06: Project data fetching and filtering
 */

import { useEffect, useMemo, useState } from 'react'

import type { FilterState } from '../types/project'
import { MOCK_PROJECTS } from '../constants/mockData'

interface UseProjectsOptions {
  filters: FilterState
  delay?: number // Simulate network delay for loading states
}

export const useProjects = ({ filters, delay = 300 }: UseProjectsOptions) => {
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)

  // Simulate initial data fetch
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, delay)

    return () => clearTimeout(timer)
  }, [delay])

  // Filter projects based on current filters
  const filteredProjects = useMemo(() => {
    let results = MOCK_PROJECTS

    // Filter by technologies
    if (filters.technologies.length > 0) {
      results = results.filter((project) =>
        project.technologies.some((tech) =>
          filters.technologies.includes(tech.id),
        ),
      )
    }

    // Filter by project types
    if (filters.projectTypes.length > 0) {
      results = results.filter((project) =>
        filters.projectTypes.includes(project.projectType),
      )
    }

    // Filter by durations
    if (filters.durations.length > 0) {
      results = results.filter((project) =>
        filters.durations.includes(project.duration),
      )
    }

    // Filter by team sizes
    if (filters.teamSizes.length > 0) {
      results = results.filter((project) =>
        filters.teamSizes.includes(project.teamSize),
      )
    }

    // Filter by search query
    if (filters.searchQuery.trim().length > 0) {
      const query = filters.searchQuery.toLowerCase().trim()
      results = results.filter(
        (project) =>
          project.title.toLowerCase().includes(query) ||
          project.description.toLowerCase().includes(query) ||
          project.technologies.some((tech) =>
            tech.name.toLowerCase().includes(query),
          ),
      )
    }

    return results
  }, [filters])

  // Simulate filter change loading
  const [isFiltering, setIsFiltering] = useState(false)

  useEffect(() => {
    setIsFiltering(true)
    const timer = setTimeout(() => {
      setIsFiltering(false)
    }, 100) // Quick optimistic update

    return () => clearTimeout(timer)
  }, [filters])

  const retry = () => {
    setIsLoading(true)
    setError(null)
    setTimeout(() => {
      setIsLoading(false)
    }, delay)
  }

  return {
    projects: filteredProjects,
    isLoading,
    isFiltering,
    error,
    retry,
    totalCount: MOCK_PROJECTS.length,
    filteredCount: filteredProjects.length,
  }
}
