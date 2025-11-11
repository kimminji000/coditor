/**
 * Archive - AI Recommendation Engine
 * 2025-11-06: Mock AI logic for filter recommendations
 */

import { TECHNOLOGIES } from '../constants/mockData'
import type { FilterRecommendation, QuickPreset, SmartHint } from '../types/ai'
import type { FilterState } from '../types/project'

/**
 * Quick Preset Templates
 */
export const QUICK_PRESETS: QuickPreset[] = [
  {
    id: 'ai-recommended',
    label: 'AI 추천 프로젝트',
    icon: '🎯',
    description: '최신 인기 프로젝트',
    filters: {
      technologies: ['react', 'typescript', 'nextjs'],
    },
  },
  {
    id: 'advanced-tech',
    label: '고급 기술 스택',
    icon: '🚀',
    description: 'AI, ML, 고성능 기술',
    filters: {
      technologies: ['pytorch', 'tensorflow', 'langchain', 'openai'],
      projectTypes: ['ai-agent', 'data-viz'],
    },
  },
  {
    id: 'quick-projects',
    label: '빠른 완성',
    icon: '⚡',
    description: '1-2주 단기 프로젝트',
    filters: {
      durations: ['1-week', '2-weeks'],
    },
  },
  {
    id: 'team-projects',
    label: '팀 프로젝트',
    icon: '👥',
    description: '3명 이상 협업',
    filters: {
      teamSizes: ['4-5', '6-plus'],
    },
  },
]

/**
 * Technology co-occurrence patterns for smart hints
 */
const TECH_PATTERNS: Record<string, string[]> = {
  react: ['typescript', 'tailwind', 'nextjs', 'nodejs'],
  vue: ['typescript', 'tailwind', 'nodejs'],
  typescript: ['react', 'nodejs', 'nextjs'],
  nextjs: ['react', 'typescript', 'tailwind'],
  nodejs: ['express', 'mongodb', 'postgresql', 'redis'],
  python: ['fastapi', 'pytorch', 'tensorflow', 'postgresql'],
  fastapi: ['python', 'postgresql', 'redis'],
  pytorch: ['python', 'tensorflow'],
  tensorflow: ['python', 'pytorch'],
  langchain: ['python', 'openai', 'fastapi'],
  openai: ['langchain', 'python', 'nodejs'],
}

/**
 * Generate next filter recommendations based on current selection
 */
export const generateFilterRecommendations = (
  currentFilters: FilterState,
): FilterRecommendation[] => {
  const recommendations: FilterRecommendation[] = []

  // Technology-based recommendations
  if (currentFilters.technologies.length > 0) {
    const lastSelectedTech =
      currentFilters.technologies[currentFilters.technologies.length - 1]
    const relatedTechs = TECH_PATTERNS[lastSelectedTech] || []

    relatedTechs
      .filter((techId) => !currentFilters.technologies.includes(techId))
      .slice(0, 3)
      .forEach((techId, index) => {
        const tech = TECHNOLOGIES.find((t) => t.id === techId)
        if (tech) {
          recommendations.push({
            id: `rec-tech-${techId}`,
            category: 'technology',
            value: techId,
            label: tech.name,
            reason: `${TECHNOLOGIES.find((t) => t.id === lastSelectedTech)?.name} 사용자의 ${Math.floor(70 - index * 10)}%가 선택`,
            popularity: 80 - index * 10,
          })
        }
      })
  }

  // Project type recommendations
  if (
    currentFilters.technologies.includes('pytorch') ||
    currentFilters.technologies.includes('tensorflow')
  ) {
    if (!currentFilters.projectTypes.includes('ai-agent')) {
      recommendations.push({
        id: 'rec-type-ai',
        category: 'projectType',
        value: 'ai-agent',
        label: 'AI 에이전트',
        reason: 'ML 기술 사용 시 추천',
        popularity: 85,
      })
    }
  }

  // Duration recommendations
  if (currentFilters.teamSizes.includes('1')) {
    if (currentFilters.durations.length === 0) {
      recommendations.push({
        id: 'rec-duration-short',
        category: 'duration',
        value: '1-week',
        label: '1주',
        reason: '1인 프로젝트에 적합',
        popularity: 65,
      })
    }
  }

  return recommendations.slice(0, 3)
}

/**
 * Generate smart hints for filter hover
 */
export const generateSmartHint = (filterId: string): SmartHint | null => {
  const relatedFilters = TECH_PATTERNS[filterId]
  if (!relatedFilters) return null

  return {
    filterId,
    relatedFilters: relatedFilters.slice(0, 3).map((id, index) => {
      const tech = TECHNOLOGIES.find((t) => t.id === id)
      return {
        id,
        label: tech?.name || id,
        coOccurrence: 80 - index * 10,
      }
    }),
  }
}

/**
 * Calculate project similarity score
 */
export const calculateSimilarity = (
  project1: { technologies: string[]; projectType: string },
  project2: { technologies: string[]; projectType: string },
): number => {
  let score = 0

  // Technology overlap
  const tech1Set = new Set(project1.technologies)
  const tech2Set = new Set(project2.technologies)
  const intersection = [...tech1Set].filter((t) => tech2Set.has(t))
  const techScore =
    (intersection.length / Math.max(tech1Set.size, tech2Set.size)) * 70

  // Project type match
  const typeScore = project1.projectType === project2.projectType ? 30 : 0

  score = techScore + typeScore
  return Math.round(score)
}
