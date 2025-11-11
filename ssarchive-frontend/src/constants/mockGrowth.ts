import type { GrowthData, GrowthMetric, ActivityData } from '../types/growth'

/**
 * Generate timeline data for the past N months
 */
const generateTimeline = (months: number): GrowthMetric[] => {
  const timeline: GrowthMetric[] = []
  const today = new Date()

  for (let i = months - 1; i >= 0; i--) {
    const date = new Date(today)
    date.setMonth(date.getMonth() - i)

    timeline.push({
      date: date.toISOString().split('T')[0],
      totalProjects: 3 + Math.floor(Math.random() * 5) + i * 2,
      totalCommits: 20 + Math.floor(Math.random() * 30) + i * 5,
      techCount: 5 + Math.floor(Math.random() * 3),
      qualityScoreAvg: 70 + Math.floor(Math.random() * 20),
    })
  }

  return timeline
}

/**
 * Generate activity heatmap data for the past year
 */
export const generateActivityData = (): ActivityData[] => {
  const data: ActivityData[] = []
  const today = new Date()

  for (let i = 364; i >= 0; i--) {
    const date = new Date(today)
    date.setDate(date.getDate() - i)

    // Simulate activity patterns (more on weekdays, less on weekends)
    const dayOfWeek = date.getDay()
    const isWeekend = dayOfWeek === 0 || dayOfWeek === 6
    const baseActivity = isWeekend ? 2 : 8

    data.push({
      date: date.toISOString().split('T')[0],
      count: Math.floor(Math.random() * baseActivity),
    })
  }

  return data
}

/**
 * Mock growth data for 1 month period
 */
export const mockGrowthData1M: GrowthData = {
  userId: 'user-1',
  period: {
    start: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    end: new Date().toISOString().split('T')[0],
  },

  summary: {
    totalProjects: 15,
    totalCommits: 234,
    uniqueTechs: 12,
    averageQuality: 82,
    growthRate: 15.5,
  },

  timeline: generateTimeline(1),

  languages: {
    TypeScript: 45,
    JavaScript: 25,
    Python: 15,
    Java: 8,
    Go: 5,
    Rust: 2,
  },

  techStack: {
    added: ['Next.js', 'Prisma', 'tRPC'],
    removed: ['Redux'],
    consistent: ['React', 'Node.js', 'PostgreSQL', 'Docker', 'Git'],
  },

  activityPattern: {
    byDayOfWeek: [5, 45, 52, 48, 50, 42, 12], // Sun-Sat
    byHour: [
      0, 0, 0, 0, 0, 0, 2, 5, 8, 12, 15, 18, 20, 22, 25, 28, 24, 20, 15, 10, 8, 5, 2, 1,
    ],
  },

  recommendations: [
    {
      projectId: '101',
      projectName: 'awesome-typescript',
      description: 'A curated list of awesome TypeScript resources and libraries',
      reason: 'TypeScript 경험을 확장하고 최신 패턴을 배울 수 있습니다',
      matchScore: 92,
    },
    {
      projectId: '102',
      projectName: 'react-patterns',
      description: 'Modern React patterns and best practices',
      reason: 'React 아키텍처 패턴을 심화 학습할 수 있습니다',
      matchScore: 88,
    },
    {
      projectId: '103',
      projectName: 'node-microservices',
      description: 'Microservices architecture with Node.js',
      reason: '백엔드 아키텍처 경험을 확장하고 MSA를 배울 수 있습니다',
      matchScore: 85,
    },
  ],
}

/**
 * Mock growth data for 3 months period
 */
export const mockGrowthData3M: GrowthData = {
  userId: 'user-1',
  period: {
    start: new Date(Date.now() - 90 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    end: new Date().toISOString().split('T')[0],
  },

  summary: {
    totalProjects: 18,
    totalCommits: 456,
    uniqueTechs: 15,
    averageQuality: 85,
    growthRate: 28.3,
  },

  timeline: generateTimeline(3),

  languages: {
    TypeScript: 48,
    JavaScript: 22,
    Python: 12,
    Java: 10,
    Go: 6,
    Rust: 2,
  },

  techStack: {
    added: ['Next.js', 'Prisma', 'tRPC', 'Tailwind CSS', 'Zustand'],
    removed: ['Redux', 'Sass'],
    consistent: ['React', 'Node.js', 'PostgreSQL', 'Docker', 'Git'],
  },

  activityPattern: {
    byDayOfWeek: [8, 65, 72, 68, 70, 62, 18],
    byHour: [
      0, 0, 0, 0, 0, 0, 3, 8, 15, 22, 28, 32, 35, 38, 42, 45, 40, 35, 28, 20, 15, 10, 5, 2,
    ],
  },

  recommendations: mockGrowthData1M.recommendations,
}

/**
 * Mock growth data for 6 months period
 */
export const mockGrowthData6M: GrowthData = {
  userId: 'user-1',
  period: {
    start: new Date(Date.now() - 180 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    end: new Date().toISOString().split('T')[0],
  },

  summary: {
    totalProjects: 22,
    totalCommits: 892,
    uniqueTechs: 18,
    averageQuality: 87,
    growthRate: 45.2,
  },

  timeline: generateTimeline(6),

  languages: {
    TypeScript: 50,
    JavaScript: 20,
    Python: 12,
    Java: 8,
    Go: 7,
    Rust: 3,
  },

  techStack: {
    added: ['Next.js', 'Prisma', 'tRPC', 'Tailwind CSS', 'Zustand', 'Vitest'],
    removed: ['Redux', 'Sass', 'Jest'],
    consistent: ['React', 'Node.js', 'PostgreSQL', 'Docker', 'Git'],
  },

  activityPattern: {
    byDayOfWeek: [12, 85, 92, 88, 90, 82, 25],
    byHour: [
      0, 0, 0, 0, 0, 0, 5, 12, 22, 32, 42, 48, 52, 55, 58, 62, 55, 48, 38, 28, 20, 15, 8, 3,
    ],
  },

  recommendations: mockGrowthData1M.recommendations,
}

/**
 * Mock growth data for 1 year period
 */
export const mockGrowthData1Y: GrowthData = {
  userId: 'user-1',
  period: {
    start: new Date(Date.now() - 365 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    end: new Date().toISOString().split('T')[0],
  },

  summary: {
    totalProjects: 28,
    totalCommits: 1654,
    uniqueTechs: 22,
    averageQuality: 88,
    growthRate: 72.5,
  },

  timeline: generateTimeline(12),

  languages: {
    TypeScript: 52,
    JavaScript: 18,
    Python: 12,
    Java: 8,
    Go: 6,
    Rust: 4,
  },

  techStack: {
    added: [
      'Next.js',
      'Prisma',
      'tRPC',
      'Tailwind CSS',
      'Zustand',
      'Vitest',
      'Playwright',
      'Turborepo',
    ],
    removed: ['Redux', 'Sass', 'Jest', 'Webpack'],
    consistent: ['React', 'Node.js', 'PostgreSQL', 'Docker', 'Git', 'TypeScript'],
  },

  activityPattern: {
    byDayOfWeek: [15, 105, 115, 110, 112, 98, 30],
    byHour: [
      0, 0, 0, 0, 0, 0, 8, 18, 32, 45, 58, 65, 70, 75, 78, 82, 75, 65, 52, 38, 28, 20, 12, 5,
    ],
  },

  recommendations: [
    ...mockGrowthData1M.recommendations,
    {
      projectId: '104',
      projectName: 'rust-web-framework',
      description: 'Modern web framework in Rust',
      reason: '새로운 언어를 배우고 성능 최적화 경험을 쌓을 수 있습니다',
      matchScore: 78,
    },
  ],
}

/**
 * Mock growth data for all time
 */
export const mockGrowthDataAll: GrowthData = {
  userId: 'user-1',
  period: {
    start: new Date(Date.now() - 730 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    end: new Date().toISOString().split('T')[0],
  },

  summary: {
    totalProjects: 35,
    totalCommits: 2842,
    uniqueTechs: 28,
    averageQuality: 89,
    growthRate: 125.8,
  },

  timeline: generateTimeline(24),

  languages: {
    TypeScript: 55,
    JavaScript: 15,
    Python: 12,
    Java: 8,
    Go: 6,
    Rust: 4,
  },

  techStack: {
    added: [
      'Next.js',
      'Prisma',
      'tRPC',
      'Tailwind CSS',
      'Zustand',
      'Vitest',
      'Playwright',
      'Turborepo',
      'GraphQL',
      'Redis',
    ],
    removed: ['Redux', 'Sass', 'Jest', 'Webpack', 'AngularJS'],
    consistent: ['React', 'Node.js', 'PostgreSQL', 'Docker', 'Git', 'TypeScript'],
  },

  activityPattern: {
    byDayOfWeek: [20, 145, 158, 152, 155, 135, 42],
    byHour: [
      0, 0, 0, 0, 0, 0, 12, 25, 42, 58, 72, 85, 92, 98, 102, 108, 98, 85, 68, 52, 38, 28, 18, 8,
    ],
  },

  recommendations: [
    ...mockGrowthData1Y.recommendations,
    {
      projectId: '105',
      projectName: 'system-design-primer',
      description: 'Learn how to design large-scale systems',
      reason: '대규모 시스템 설계 능력을 향상시킬 수 있습니다',
      matchScore: 95,
    },
  ],
}
