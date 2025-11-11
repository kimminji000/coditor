export interface ProjectAnalysis {
  id: string
  projectId: string
  analyzedAt: string

  // Code quality
  qualityScore: number // 0-100
  complexity: {
    average: number
    max: number
    files: Array<{ path: string; complexity: number }>
  }
  testCoverage?: number // 0-100
  linterWarnings: number

  // Tech stack
  techStack: {
    languages: Record<string, number> // language: percentage
    frameworks: string[]
    libraries: Array<{ name: string; version: string; category?: string }>
    databases: string[]
  }

  // Commit analysis
  commitStats: {
    total: number
    lastMonth: number
    averagePerWeek: number
    contributors: number
  }

  // AI analysis
  aiAnalysis: {
    strengths: string[]
    weaknesses: string[]
    suggestions: Array<{
      title: string
      description: string
      priority: 'high' | 'medium' | 'low'
    }>
    overallComment: string
  }

  // Additional metrics
  readme?: string
  openIssues?: number
  techDiversityScore?: number
  recommendedTechs?: Array<{
    name: string
    reason: string
    category: string
  }>
}

export type QualityGrade = 'S' | 'A' | 'B' | 'C' | 'D' | 'F'

export const getQualityGrade = (score: number): QualityGrade => {
  if (score >= 95) return 'S'
  if (score >= 85) return 'A'
  if (score >= 75) return 'B'
  if (score >= 60) return 'C'
  if (score >= 50) return 'D'
  return 'F'
}

export const getQualityColor = (score: number): string => {
  if (score >= 75) return 'success'
  if (score >= 50) return 'warning'
  return 'error'
}
