/**
 * Filter Count Utilities
 * Calculate project counts for each filter option
 */

import type { Project } from '../types/project'

export const calculateTechnologyCounts = (
  projects: Project[],
): Record<string, number> => {
  const counts: Record<string, number> = {}

  projects.forEach((project) => {
    project.technologies.forEach((tech) => {
      counts[tech.id] = (counts[tech.id] || 0) + 1
    })
  })

  return counts
}

export const calculateProjectTypeCounts = (
  projects: Project[],
): Record<string, number> => {
  const counts: Record<string, number> = {}

  projects.forEach((project) => {
    counts[project.projectType] = (counts[project.projectType] || 0) + 1
  })

  return counts
}

export const calculateDurationCounts = (
  projects: Project[],
): Record<string, number> => {
  const counts: Record<string, number> = {}

  projects.forEach((project) => {
    counts[project.duration] = (counts[project.duration] || 0) + 1
  })

  return counts
}

export const calculateTeamSizeCounts = (
  projects: Project[],
): Record<string, number> => {
  const counts: Record<string, number> = {}

  projects.forEach((project) => {
    counts[project.teamSize] = (counts[project.teamSize] || 0) + 1
  })

  return counts
}
