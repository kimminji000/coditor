import type { Project } from '../types'

/**
 * Mock project data for SSArchive
 */
export const mockProjects: Project[] = [
  {
    id: '1',
    title: 'Memozy',
    summary: '지식 정착을 위한 AI 기반 퀴즈 학습 플랫폼',
    category: '교육',
    cohort: '1기',
    track: '공통',
    tags: ['React', 'Python', 'TensorFlow', 'FastAPI'],
    views: 246,
    dateISO: '2025-10-22',
    isBookmarked: true,
  },
  {
    id: '2',
    title: '반숙이',
    summary: '모바일, 웨어러블 센서를 활용한 나의 생활 습관 개선 친구',
    category: '헬스케어',
    cohort: '2기',
    track: '특화',
    tags: ['React Native', 'Node.js', 'MongoDB', 'TensorFlow Lite'],
    views: 189,
    dateISO: '2025-10-22',
    isBookmarked: false,
  },
  {
    id: '3',
    title: 'CC(CellCheck)',
    summary: '자동 방전 스마트 폐건전지수거함',
    category: '커머스',
    cohort: '1기',
    track: '자율',
    tags: ['Next.js', 'Solidity', 'Ethereum', 'IPFS'],
    views: 168,
    dateISO: '2025-10-21',
    isBookmarked: true,
  },
  {
    id: '4',
    title: '갤럭시 키보드 플러스',
    summary: 'RAG와 MCP를 활용하여 다른 서비스와 연결하는 AI 스마트 키보드',
    category: '소셜',
    cohort: '3기',
    track: '공통',
    tags: ['Vue.js', 'Django', 'Redis', 'PostgreSQL'],
    views: 156,
    dateISO: '2025-10-21',
    isBookmarked: false,
  },
  {
    id: '5',
    title: 'CHO:LOG',
    summary: '초보자를 위한 로그 매니저 서비스',
    category: '생산성',
    cohort: '2기',
    track: '특화',
    tags: ['React', 'Node.js', 'GraphQL', 'PostgreSQL'],
    views: 203,
    dateISO: '2025-10-20',
    isBookmarked: false,
  },
  {
    id: '6',
    title: 'CODENOVA',
    summary: '코딩 기반 실전 타자 게임 플랫폼 서비스',
    category: '엔터테인먼트',
    cohort: '1기',
    track: '자율',
    tags: ['Unity', 'ARKit', 'ARCore', 'Three.js'],
    views: 178,
    dateISO: '2025-10-20',
    isBookmarked: true,
  },
  {
    id: '7',
    title: 'SCV',
    summary: '블록 코딩 인터페이스를 활용한 딥러닝 모델 개발 플랫폼',
    category: '핀테크',
    cohort: '4기',
    track: '공통',
    tags: ['React Native', 'Spring Boot', 'MySQL', 'TensorFlow'],
    views: 312,
    dateISO: '2025-10-19',
    isBookmarked: false,
  },
  {
    id: '8',
    title: 'SAI',
    summary: '블록코딩 기반 AI 실습 서비스',
    category: '게임',
    cohort: '5기',
    track: '특화',
    tags: ['Unity', 'Node.js', 'WebSocket', 'Solidity'],
    views: 267,
    dateISO: '2025-10-19',
    isBookmarked: false,
  },
  {
    id: '9',
    title: 'Hello Job',
    summary: '개발자 취업 준비, A부터 Z까지',
    category: '교육',
    cohort: '6기',
    track: '자율',
    tags: ['React', 'Node.js', 'WebRTC', 'Monaco Editor'],
    views: 421,
    dateISO: '2025-10-18',
    isBookmarked: true,
  },
  {
    id: '10',
    title: 'BeeCareful',
    summary: '컴퓨터 비전 기반 꿀벌 질병 탐지 및 말벌 요격 시스템',
    category: '환경',
    cohort: '3기',
    track: '공통',
    tags: ['Vue.js', 'Python', 'FastAPI', 'Chart.js'],
    views: 134,
    dateISO: '2025-10-18',
    isBookmarked: false,
  },
  {
    id: '11',
    title: 'PushOfLife',
    summary: '갤럭시 워치를 통한 응급상황 대처 및 심폐소생술 실시간 가이드',
    category: '여행',
    cohort: '7기',
    track: '특화',
    tags: ['Next.js', 'Python', 'OpenAI API', 'PostgreSQL'],
    views: 298,
    dateISO: '2025-10-17',
    isBookmarked: false,
  },
  {
    id: '12',
    title: 'E.D.I.T.H.',
    summary: 'AI를 활용한 자동 코드리뷰 및 포트폴리오 생성 개발보조 툴',
    category: '푸드테크',
    cohort: '4기',
    track: '자율',
    tags: ['React Native', 'Django', 'TensorFlow', 'Redis'],
    views: 223,
    dateISO: '2025-10-17',
    isBookmarked: false,
  },
]

/**
 * Get all projects
 */
export const getAllProjects = (): Project[] => {
  return mockProjects
}

/**
 * Get bookmarked projects
 */
export const getBookmarkedProjects = (): Project[] => {
  return mockProjects.filter((project) => project.isBookmarked)
}

/**
 * Search projects by query
 */
export const searchProjects = (query: string): Project[] => {
  if (!query.trim()) return mockProjects

  const searchQuery = query.toLowerCase()
  return mockProjects.filter(
    (project) =>
      project.title.toLowerCase().includes(searchQuery) ||
      project.summary.toLowerCase().includes(searchQuery) ||
      project.tags.some((tag) => tag.toLowerCase().includes(searchQuery)),
  )
}

/**
 * Filter projects by category
 */
export const filterByCategory = (category: string): Project[] => {
  return mockProjects.filter((project) => project.category === category)
}

/**
 * Get project statistics
 */
export const getProjectStats = () => {
  return {
    total: mockProjects.length,
    bookmarked: mockProjects.filter((p) => p.isBookmarked).length,
    categories: [...new Set(mockProjects.map((p) => p.category))].length,
    totalViews: mockProjects.reduce((sum, p) => sum + p.views, 0),
  }
}
