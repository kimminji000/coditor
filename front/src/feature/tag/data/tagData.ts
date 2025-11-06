import type { Tag } from '@/feature/explore/types'

export type TagCategory = 'tech' | 'domain' | 'feature'

export interface UsageTrendItem {
  cohort: string // 예: '1기', '2기'
  count: number
}

export interface TagData {
  id: string
  name: string
  category: TagCategory
  description: string
  projectCount: number
  isPopular: boolean
  usageTrend?: UsageTrendItem[] // 기수별 사용 추이 데이터
  relatedTags?: string[] // 함께 사용된 태그 ID 배열
}

// 기술 스택 태그들 (8개)
const techTags: TagData[] = [
  {
    id: 'tech-1',
    name: 'React',
    category: 'tech',
    description: '프론트엔드 웹 개발 라이브러리',
    projectCount: 12,
    isPopular: true,
    usageTrend: [
      { cohort: '1기', count: 3 },
      { cohort: '2기', count: 5 },
      { cohort: '3기', count: 4 },
    ],
    relatedTags: ['tech-6', 'tech-5', 'tech-10', 'feature-1'],
  },
  {
    id: 'tech-2',
    name: 'Vue.js',
    category: 'tech',
    description: '진보적인 JavaScript 프레임워크',
    projectCount: 8,
    isPopular: true,
  },
  {
    id: 'tech-3',
    name: 'Node.js',
    category: 'tech',
    description: 'JavaScript 런타임 환경',
    projectCount: 15,
    isPopular: true,
  },
  {
    id: 'tech-4',
    name: 'Spring Boot',
    category: 'tech',
    description: 'Java 기반 백엔드 프레임워크',
    projectCount: 10,
    isPopular: true,
  },
  {
    id: 'tech-5',
    name: 'Python',
    category: 'tech',
    description: '다목적 프로그래밍 언어',
    projectCount: 18,
    isPopular: true,
    usageTrend: [
      { cohort: '1기', count: 6 },
      { cohort: '2기', count: 8 },
      { cohort: '3기', count: 4 },
    ],
    relatedTags: ['tech-3', 'feature-1', 'feature-4', 'domain-1'],
  },
  {
    id: 'tech-6',
    name: 'TypeScript',
    category: 'tech',
    description: 'JavaScript의 타입 안전성 확장',
    projectCount: 14,
    isPopular: true,
  },
  {
    id: 'tech-7',
    name: 'Docker',
    category: 'tech',
    description: '컨테이너화 플랫폼',
    projectCount: 9,
    isPopular: false,
  },
  {
    id: 'tech-8',
    name: 'MongoDB',
    category: 'tech',
    description: 'NoSQL 문서 데이터베이스',
    projectCount: 7,
    isPopular: false,
  },
  {
    id: 'tech-9',
    name: 'PostgreSQL',
    category: 'tech',
    description: '오픈소스 관계형 데이터베이스',
    projectCount: 6,
    isPopular: false,
  },
  {
    id: 'tech-10',
    name: 'AWS',
    category: 'tech',
    description: '아마존 웹 서비스 클라우드 플랫폼',
    projectCount: 11,
    isPopular: true,
  },
]

// 도메인 태그들 (8개)
const domainTags: TagData[] = [
  {
    id: 'domain-1',
    name: '교육',
    category: 'domain',
    description: '학습과 교육 관련 서비스',
    projectCount: 8,
    isPopular: true,
    usageTrend: [
      { cohort: '1기', count: 4 },
      { cohort: '2기', count: 3 },
      { cohort: '3기', count: 1 },
    ],
    relatedTags: ['tech-1', 'tech-5', 'feature-3', 'feature-4'],
  },
  {
    id: 'domain-2',
    name: '헬스케어',
    category: 'domain',
    description: '건강 및 의료 관련 서비스',
    projectCount: 6,
    isPopular: true,
  },
  {
    id: 'domain-3',
    name: '금융',
    category: 'domain',
    description: '금융 및 핀테크 서비스',
    projectCount: 5,
    isPopular: true,
  },
  {
    id: 'domain-4',
    name: '이커머스',
    category: 'domain',
    description: '온라인 쇼핑 및 거래 플랫폼',
    projectCount: 9,
    isPopular: true,
  },
  {
    id: 'domain-5',
    name: '게임',
    category: 'domain',
    description: '게임 및 엔터테인먼트',
    projectCount: 7,
    isPopular: true,
  },
  {
    id: 'domain-6',
    name: '소셜',
    category: 'domain',
    description: '소셜 네트워킹 및 커뮤니티',
    projectCount: 4,
    isPopular: false,
  },
  {
    id: 'domain-7',
    name: '비즈니스',
    category: 'domain',
    description: '기업용 서비스 및 도구',
    projectCount: 8,
    isPopular: true,
  },
  {
    id: 'domain-8',
    name: '여행',
    category: 'domain',
    description: '여행 및 관광 관련 서비스',
    projectCount: 3,
    isPopular: false,
  },
  {
    id: 'domain-9',
    name: '푸드',
    category: 'domain',
    description: '음식 및 배달 서비스',
    projectCount: 5,
    isPopular: false,
  },
  {
    id: 'domain-10',
    name: '모빌리티',
    category: 'domain',
    description: '교통 및 이동 관련 서비스',
    projectCount: 4,
    isPopular: false,
  },
]

// 기능 태그들 (8개)
const featureTags: TagData[] = [
  {
    id: 'feature-1',
    name: 'AI',
    category: 'feature',
    description: '인공지능 기술을 활용한 기능',
    projectCount: 12,
    isPopular: true,
  },
  {
    id: 'feature-2',
    name: '협업',
    category: 'feature',
    description: '팀워크와 협업 도구',
    projectCount: 9,
    isPopular: true,
  },
  {
    id: 'feature-3',
    name: '개인화',
    category: 'feature',
    description: '사용자 맞춤형 서비스',
    projectCount: 7,
    isPopular: true,
  },
  {
    id: 'feature-4',
    name: '검색',
    category: 'feature',
    description: '검색 및 필터링 기능',
    projectCount: 15,
    isPopular: true,
  },
  {
    id: 'feature-5',
    name: '인증',
    category: 'feature',
    description: '사용자 인증 및 보안',
    projectCount: 11,
    isPopular: true,
  },
  {
    id: 'feature-6',
    name: '알림',
    category: 'feature',
    description: '푸시 알림 및 알림 시스템',
    projectCount: 8,
    isPopular: false,
  },
  {
    id: 'feature-7',
    name: '채팅',
    category: 'feature',
    description: '실시간 메시징 기능',
    projectCount: 6,
    isPopular: false,
  },
  {
    id: 'feature-8',
    name: '대시보드',
    category: 'feature',
    description: '데이터 시각화 및 관리',
    projectCount: 10,
    isPopular: true,
  },
  {
    id: 'feature-9',
    name: '스케줄링',
    category: 'feature',
    description: '일정 관리 및 예약 시스템',
    projectCount: 5,
    isPopular: false,
  },
  {
    id: 'feature-10',
    name: '공유',
    category: 'feature',
    description: '콘텐츠 공유 및 배포',
    projectCount: 7,
    isPopular: false,
  },
]

// 모든 태그 통합
export const allTags: TagData[] = [...techTags, ...domainTags, ...featureTags]

// 카테고리별 태그 가져오기
export const getTagsByCategory = (category: TagCategory): TagData[] => {
  return allTags.filter((tag) => tag.category === category)
}

// 인기 태그 가져오기
export const getPopularTags = (): TagData[] => {
  return allTags.filter((tag) => tag.isPopular)
}

// 태그 검색
export const searchTags = (
  query: string,
  category?: TagCategory,
): TagData[] => {
  let filtered = allTags

  if (category) {
    filtered = filtered.filter((tag) => tag.category === category)
  }

  if (query.trim()) {
    const searchQuery = query.toLowerCase()
    filtered = filtered.filter(
      (tag) =>
        tag.name.toLowerCase().includes(searchQuery) ||
        tag.description.toLowerCase().includes(searchQuery),
    )
  }

  return filtered
}

// 태그 통계
export const getTagStats = () => {
  return {
    total: allTags.length,
    tech: techTags.length,
    domain: domainTags.length,
    feature: featureTags.length,
    popular: allTags.filter((tag) => tag.isPopular).length,
  }
}

// TagData를 Tag 타입으로 변환 (ExplorePage와의 호환성을 위해)
export const convertToTag = (tagData: TagData): Tag => {
  return {
    id: tagData.id,
    name: tagData.name,
    category: tagData.category,
  }
}
