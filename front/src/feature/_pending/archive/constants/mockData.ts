/**
 * Archive V2 - Mock Data
 * 2025-11-06: Dummy project data for development
 */

import type { Project, Technology } from '../types/project'

export const TECHNOLOGIES: Technology[] = [
  { id: 'react', name: 'React', category: 'frontend' },
  { id: 'vue', name: 'Vue.js', category: 'frontend' },
  { id: 'typescript', name: 'TypeScript', category: 'frontend' },
  { id: 'nextjs', name: 'Next.js', category: 'frontend' },
  { id: 'tailwind', name: 'TailwindCSS', category: 'frontend' },
  { id: 'nodejs', name: 'Node.js', category: 'backend' },
  { id: 'python', name: 'Python', category: 'backend' },
  { id: 'java', name: 'Java', category: 'backend' },
  { id: 'springboot', name: 'Spring Boot', category: 'backend' },
  { id: 'express', name: 'Express', category: 'backend' },
  { id: 'fastapi', name: 'FastAPI', category: 'backend' },
  { id: 'mongodb', name: 'MongoDB', category: 'database' },
  { id: 'postgresql', name: 'PostgreSQL', category: 'database' },
  { id: 'mysql', name: 'MySQL', category: 'database' },
  { id: 'redis', name: 'Redis', category: 'database' },
  { id: 'docker', name: 'Docker', category: 'devops' },
  { id: 'k8s', name: 'Kubernetes', category: 'devops' },
  { id: 'aws', name: 'AWS', category: 'devops' },
  { id: 'gcp', name: 'GCP', category: 'devops' },
  { id: 'tensorflow', name: 'TensorFlow', category: 'ai-ml' },
  { id: 'pytorch', name: 'PyTorch', category: 'ai-ml' },
  { id: 'langchain', name: 'LangChain', category: 'ai-ml' },
  { id: 'openai', name: 'OpenAI API', category: 'ai-ml' },
]

export const MOCK_PROJECTS: Project[] = [
  {
    id: 'proj-001',
    title: 'AI 기반 실시간 번역 채팅 플랫폼',
    description: '실시간 다국어 번역을 지원하는 채팅 애플리케이션',
    technologies: [
      TECHNOLOGIES[0], // React
      TECHNOLOGIES[5], // Node.js
      TECHNOLOGIES[11], // MongoDB
      TECHNOLOGIES[22], // OpenAI API
    ],
    projectType: 'web-app',
    duration: '4-weeks',
    teamSize: '4-5',
    completionStatus: 'completed',
    imageUrl: '/images/projects/chat-platform.jpg',
    author: {
      id: 'user-001',
      name: '김철수',
      initials: 'KCS',
    },
    source: 'github',
    createdAt: '2024-10-15T09:00:00Z',
    updatedAt: '2024-11-01T14:30:00Z',
    viewCount: 324,
    bookmarkCount: 45,
  },
  {
    id: 'proj-002',
    title: '스마트 헬스케어 IoT 모니터링 시스템',
    description: '웨어러블 디바이스 데이터를 실시간으로 수집하고 분석',
    technologies: [
      TECHNOLOGIES[1], // Vue.js
      TECHNOLOGIES[10], // FastAPI
      TECHNOLOGIES[13], // PostgreSQL
      TECHNOLOGIES[15], // Docker
    ],
    projectType: 'iot',
    duration: '8-weeks-plus',
    teamSize: '6-plus',
    completionStatus: 'improving',
    imageUrl: '/images/projects/healthcare-iot.jpg',
    author: {
      id: 'user-002',
      name: '이영희',
      initials: 'LYH',
    },
    source: 'ssafy',
    createdAt: '2024-09-20T10:00:00Z',
    updatedAt: '2024-11-05T16:45:00Z',
    viewCount: 567,
    bookmarkCount: 89,
  },
  {
    id: 'proj-003',
    title: '블록체인 기반 투명한 기부 플랫폼',
    description: '스마트 컨트랙트로 기부금 투명성 보장',
    technologies: [
      TECHNOLOGIES[3], // Next.js
      TECHNOLOGIES[2], // TypeScript
      TECHNOLOGIES[9], // Express
      TECHNOLOGIES[11], // MongoDB
    ],
    projectType: 'blockchain',
    duration: '4-weeks',
    teamSize: '2-3',
    completionStatus: 'completed',
    imageUrl: '/images/projects/donation-blockchain.jpg',
    author: {
      id: 'user-003',
      name: '박민수',
      initials: 'PMS',
    },
    source: 'github',
    createdAt: '2024-10-01T08:30:00Z',
    updatedAt: '2024-10-28T12:00:00Z',
    viewCount: 412,
    bookmarkCount: 67,
  },
  {
    id: 'proj-004',
    title: '데이터 시각화 대시보드',
    description: 'D3.js 기반 인터랙티브 비즈니스 인텔리젼스 도구',
    technologies: [
      TECHNOLOGIES[0], // React
      TECHNOLOGIES[2], // TypeScript
      TECHNOLOGIES[6], // Python
      TECHNOLOGIES[13], // PostgreSQL
    ],
    projectType: 'data-viz',
    duration: '2-weeks',
    teamSize: '2-3',
    completionStatus: 'completed',
    imageUrl: '/images/projects/data-dashboard.jpg',
    author: {
      id: 'user-004',
      name: '최지은',
      initials: 'CJE',
    },
    source: 'ssafy',
    createdAt: '2024-10-10T11:00:00Z',
    updatedAt: '2024-10-24T15:20:00Z',
    viewCount: 289,
    bookmarkCount: 34,
  },
  {
    id: 'proj-005',
    title: 'AI 이미지 생성 모바일 앱',
    description: 'Stable Diffusion 기반 이미지 생성 및 편집',
    technologies: [
      TECHNOLOGIES[0], // React
      TECHNOLOGIES[20], // PyTorch
      TECHNOLOGIES[10], // FastAPI
      TECHNOLOGIES[14], // Redis
    ],
    projectType: 'mobile',
    duration: '8-weeks-plus',
    teamSize: '4-5',
    completionStatus: 'in-progress',
    imageUrl: '/images/projects/ai-image-gen.jpg',
    author: {
      id: 'user-005',
      name: '정다은',
      initials: 'JDE',
    },
    source: 'github',
    createdAt: '2024-09-15T09:30:00Z',
    updatedAt: '2024-11-06T10:15:00Z',
    viewCount: 678,
    bookmarkCount: 112,
  },
  {
    id: 'proj-006',
    title: '실시간 멀티플레이어 퀴즈 게임',
    description: 'WebSocket 기반 실시간 경쟁 퀴즈 플랫폼',
    technologies: [
      TECHNOLOGIES[1], // Vue.js
      TECHNOLOGIES[5], // Node.js
      TECHNOLOGIES[14], // Redis
      TECHNOLOGIES[15], // Docker
    ],
    projectType: 'game',
    duration: '4-weeks',
    teamSize: '4-5',
    completionStatus: 'completed',
    imageUrl: '/images/projects/quiz-game.jpg',
    author: {
      id: 'user-006',
      name: '강태웅',
      initials: 'KTW',
    },
    source: 'ssafy',
    createdAt: '2024-10-05T13:00:00Z',
    updatedAt: '2024-10-30T17:45:00Z',
    viewCount: 523,
    bookmarkCount: 78,
  },
  {
    id: 'proj-007',
    title: '맞춤형 학습 추천 AI 에이전트',
    description: 'LLM 기반 개인화 학습 경로 제안 시스템',
    technologies: [
      TECHNOLOGIES[3], // Next.js
      TECHNOLOGIES[21], // LangChain
      TECHNOLOGIES[13], // PostgreSQL
      TECHNOLOGIES[22], // OpenAI API
    ],
    projectType: 'ai-agent',
    duration: '8-weeks-plus',
    teamSize: '6-plus',
    completionStatus: 'improving',
    imageUrl: '/images/projects/learning-ai.jpg',
    author: {
      id: 'user-007',
      name: '송혜린',
      initials: 'SHR',
    },
    source: 'github',
    createdAt: '2024-08-20T10:00:00Z',
    updatedAt: '2024-11-04T14:00:00Z',
    viewCount: 834,
    bookmarkCount: 145,
  },
  {
    id: 'proj-008',
    title: '로컬 맛집 추천 웹 서비스',
    description: '위치 기반 맛집 발견 및 리뷰 공유 플랫폼',
    technologies: [
      TECHNOLOGIES[0], // React
      TECHNOLOGIES[8], // Spring Boot
      TECHNOLOGIES[12], // MySQL
      TECHNOLOGIES[17], // AWS
    ],
    projectType: 'web-app',
    duration: '2-weeks',
    teamSize: '2-3',
    completionStatus: 'completed',
    imageUrl: '/images/projects/restaurant-finder.jpg',
    author: {
      id: 'user-008',
      name: '윤서준',
      initials: 'YSJ',
    },
    source: 'ssafy',
    createdAt: '2024-10-20T08:00:00Z',
    updatedAt: '2024-11-02T11:30:00Z',
    viewCount: 245,
    bookmarkCount: 28,
  },
  {
    id: 'proj-009',
    title: '개발자 포트폴리오 자동 생성 도구',
    description: 'GitHub 데이터 기반 포트폴리오 자동 생성',
    technologies: [
      TECHNOLOGIES[3], // Next.js
      TECHNOLOGIES[2], // TypeScript
      TECHNOLOGIES[5], // Node.js
      TECHNOLOGIES[11], // MongoDB
    ],
    projectType: 'web-app',
    duration: '1-week',
    teamSize: '1',
    completionStatus: 'completed',
    imageUrl: '/images/projects/portfolio-gen.jpg',
    author: {
      id: 'user-009',
      name: '임현우',
      initials: 'LHW',
    },
    source: 'github',
    createdAt: '2024-10-25T14:00:00Z',
    updatedAt: '2024-10-31T16:00:00Z',
    viewCount: 189,
    bookmarkCount: 22,
  },
  {
    id: 'proj-010',
    title: '실시간 협업 화이트보드',
    description: 'WebRTC 기반 실시간 공동 작업 도구',
    technologies: [
      TECHNOLOGIES[0], // React
      TECHNOLOGIES[5], // Node.js
      TECHNOLOGIES[14], // Redis
      TECHNOLOGIES[15], // Docker
    ],
    projectType: 'web-app',
    duration: '4-weeks',
    teamSize: '4-5',
    completionStatus: 'in-progress',
    imageUrl: '/images/projects/whiteboard.jpg',
    author: {
      id: 'user-010',
      name: '한지민',
      initials: 'HJM',
    },
    source: 'ssafy',
    createdAt: '2024-10-12T09:00:00Z',
    updatedAt: '2024-11-05T13:20:00Z',
    viewCount: 456,
    bookmarkCount: 61,
  },
  {
    id: 'proj-011',
    title: '감정 분석 SNS 모니터링',
    description: '소셜 미디어 게시물 감정 분석 및 트렌드 추적',
    technologies: [
      TECHNOLOGIES[1], // Vue.js
      TECHNOLOGIES[6], // Python
      TECHNOLOGIES[19], // TensorFlow
      TECHNOLOGIES[13], // PostgreSQL
    ],
    projectType: 'ai-agent',
    duration: '4-weeks',
    teamSize: '2-3',
    completionStatus: 'completed',
    imageUrl: '/images/projects/sentiment-analysis.jpg',
    author: {
      id: 'user-011',
      name: '오세훈',
      initials: 'OSH',
    },
    source: 'github',
    createdAt: '2024-09-28T10:30:00Z',
    updatedAt: '2024-10-26T15:00:00Z',
    viewCount: 367,
    bookmarkCount: 52,
  },
  {
    id: 'proj-012',
    title: '스마트 에너지 관리 시스템',
    description: 'IoT 센서 기반 건물 에너지 최적화',
    technologies: [
      TECHNOLOGIES[3], // Next.js
      TECHNOLOGIES[10], // FastAPI
      TECHNOLOGIES[13], // PostgreSQL
      TECHNOLOGIES[16], // Kubernetes
    ],
    projectType: 'iot',
    duration: '8-weeks-plus',
    teamSize: '6-plus',
    completionStatus: 'improving',
    imageUrl: '/images/projects/energy-management.jpg',
    author: {
      id: 'user-012',
      name: '백승연',
      initials: 'BSY',
    },
    source: 'ssafy',
    createdAt: '2024-08-15T08:00:00Z',
    updatedAt: '2024-11-03T12:45:00Z',
    viewCount: 612,
    bookmarkCount: 94,
  },
  {
    id: 'proj-013',
    title: '코드 리뷰 자동화 봇',
    description: 'AI 기반 코드 품질 분석 및 개선 제안',
    technologies: [
      TECHNOLOGIES[2], // TypeScript
      TECHNOLOGIES[5], // Node.js
      TECHNOLOGIES[22], // OpenAI API
      TECHNOLOGIES[11], // MongoDB
    ],
    projectType: 'ai-agent',
    duration: '2-weeks',
    teamSize: '2-3',
    completionStatus: 'completed',
    imageUrl: '/images/projects/code-review-bot.jpg',
    author: {
      id: 'user-013',
      name: '서민재',
      initials: 'SMJ',
    },
    source: 'github',
    createdAt: '2024-10-18T11:00:00Z',
    updatedAt: '2024-10-29T14:30:00Z',
    viewCount: 298,
    bookmarkCount: 41,
  },
  {
    id: 'proj-014',
    title: '가상현실 갤러리 전시 플랫폼',
    description: 'Three.js 기반 3D 가상 미술관',
    technologies: [
      TECHNOLOGIES[0], // React
      TECHNOLOGIES[2], // TypeScript
      TECHNOLOGIES[9], // Express
      TECHNOLOGIES[17], // AWS
    ],
    projectType: 'other',
    duration: '4-weeks',
    teamSize: '4-5',
    completionStatus: 'in-progress',
    imageUrl: '/images/projects/vr-gallery.jpg',
    author: {
      id: 'user-014',
      name: '조아라',
      initials: 'JAR',
    },
    source: 'ssafy',
    createdAt: '2024-10-08T09:30:00Z',
    updatedAt: '2024-11-06T11:00:00Z',
    viewCount: 521,
    bookmarkCount: 73,
  },
]
