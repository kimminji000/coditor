/**
 * Growth Report Types
 * Types for user growth analytics and reporting
 */

/**
 * Individual growth metric for a specific date
 */
export interface GrowthMetric {
  date: string // YYYY-MM-DD
  totalProjects: number
  totalCommits: number
  techCount: number
  qualityScoreAvg: number
}

/**
 * Complete growth data for a user over a period
 */
export interface GrowthData {
  userId: string
  period: {
    start: string
    end: string
  }

  // Metric summary
  summary: {
    totalProjects: number
    totalCommits: number
    uniqueTechs: number
    averageQuality: number
    growthRate: number // % change from previous period
  }

  // Time series data
  timeline: GrowthMetric[]

  // Language distribution
  languages: Record<string, number>

  // Tech stack changes
  techStack: {
    added: string[]
    removed: string[]
    consistent: string[]
  }

  // Activity patterns
  activityPattern: {
    byDayOfWeek: number[] // 0 (Sunday) ~ 6 (Saturday)
    byHour: number[] // 0 ~ 23
  }

  // AI recommendations
  recommendations: {
    projectId: string
    projectName: string
    description: string
    reason: string
    matchScore: number // 0-100
  }[]
}

/**
 * Period selection type
 */
export type PeriodType = '1M' | '3M' | '6M' | '1Y' | 'ALL'

/**
 * Export format type
 */
export type ExportFormat = 'json' | 'csv' | 'pdf'

/**
 * Activity heatmap data point
 */
export interface ActivityData {
  date: string
  count: number
}
