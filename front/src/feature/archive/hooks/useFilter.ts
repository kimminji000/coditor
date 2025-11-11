/**
 * Archive V2 - useFilter Hook
 * 2025-11-06: Filter state management
 */

import { useState, useCallback, useMemo } from 'react'

import type {
  CompletionStatus,
  Duration,
  FilterState,
  ProjectType,
  TeamSize,
} from '../types/project'

const INITIAL_FILTER_STATE: FilterState = {
  technologies: [],
  projectTypes: [],
  durations: [],
  teamSizes: [],
  searchQuery: '',
}

export const useFilter = () => {
  const [filters, setFilters] = useState<FilterState>(INITIAL_FILTER_STATE)

  const toggleTechnology = useCallback((techId: string) => {
    setFilters((prev) => ({
      ...prev,
      technologies: prev.technologies.includes(techId)
        ? prev.technologies.filter((id) => id !== techId)
        : [...prev.technologies, techId],
    }))
  }, [])

  const toggleProjectType = useCallback((type: ProjectType) => {
    setFilters((prev) => ({
      ...prev,
      projectTypes: prev.projectTypes.includes(type)
        ? prev.projectTypes.filter((t) => t !== type)
        : [...prev.projectTypes, type],
    }))
  }, [])

  const toggleDuration = useCallback((duration: Duration) => {
    setFilters((prev) => ({
      ...prev,
      durations: prev.durations.includes(duration)
        ? prev.durations.filter((d) => d !== duration)
        : [...prev.durations, duration],
    }))
  }, [])

  const toggleTeamSize = useCallback((size: TeamSize) => {
    setFilters((prev) => ({
      ...prev,
      teamSizes: prev.teamSizes.includes(size)
        ? prev.teamSizes.filter((s) => s !== size)
        : [...prev.teamSizes, size],
    }))
  }, [])

  const setSearchQuery = useCallback((query: string) => {
    setFilters((prev) => ({
      ...prev,
      searchQuery: query,
    }))
  }, [])

  const resetFilters = useCallback(() => {
    setFilters(INITIAL_FILTER_STATE)
  }, [])

  const hasActiveFilters = useMemo(() => {
    return (
      filters.technologies.length > 0 ||
      filters.projectTypes.length > 0 ||
      filters.durations.length > 0 ||
      filters.teamSizes.length > 0 ||
      filters.searchQuery.length > 0
    )
  }, [filters])

  const activeFilterCount = useMemo(() => {
    return (
      filters.technologies.length +
      filters.projectTypes.length +
      filters.durations.length +
      filters.teamSizes.length +
      (filters.searchQuery.length > 0 ? 1 : 0)
    )
  }, [filters])

  return {
    filters,
    toggleTechnology,
    toggleProjectType,
    toggleDuration,
    toggleTeamSize,
    setSearchQuery,
    resetFilters,
    hasActiveFilters,
    activeFilterCount,
  }
}
