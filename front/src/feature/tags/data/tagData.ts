import type { Tag, TagCategory } from '../types'

/**
 * Mock tag data for SSArchive
 */
const techTags: Tag[] = [
  {
    id: 'tech-1',
    name: 'React',
    category: 'tech',
    description: '프론트엔드 웹 개발 라이브러리',
    projectCount: 12,
    isPopular: true,
    color: 'blue',
  },
  {
    id: 'tech-2',
    name: 'Vue.js',
    category: 'tech',
    description: '진보적인 JavaScript 프레임워크',
    projectCount: 8,
    isPopular: true,
    color: 'green',
  },
  {
    id: 'tech-3',
    name: 'Node.js',
    category: 'tech',
    description: 'JavaScript 런타임 환경',
    projectCount: 15,
    isPopular: true,
    color: 'green',
  },
  {
    id: 'tech-4',
    name: 'Spring Boot',
    category: 'tech',
    description: 'Java 기반 백엔드 프레임워크',
    projectCount: 10,
    isPopular: true,
    color: 'green',
  },
  {
    id: 'tech-5',
    name: 'Python',
    category: 'tech',
    description: '다목적 프로그래밍 언어',
    projectCount: 18,
    isPopular: true,
    color: 'yellow',
  },
  {
    id: 'tech-6',
    name: 'TypeScript',
    category: 'tech',
    description: 'JavaScript의 타입 안전성 확장',
    projectCount: 14,
    isPopular: true,
    color: 'blue',
  },
  {
    id: 'tech-7',
    name: 'Docker',
    category: 'tech',
    description: '컨테이너화 플랫폼',
    projectCount: 9,
    isPopular: false,
    color: 'blue',
  },
  {
    id: 'tech-8',
    name: 'MongoDB',
    category: 'tech',
    description: 'NoSQL 문서 데이터베이스',
    projectCount: 7,
    isPopular: false,
    color: 'green',
  },
]

const domainTags: Tag[] = [
  {
    id: 'domain-1',
    name: '교육',
    category: 'domain',
    description: '학습과 교육 관련 서비스',
    projectCount: 8,
    isPopular: true,
    color: 'purple',
  },
  {
    id: 'domain-2',
    name: '헬스케어',
    category: 'domain',
    description: '건강 및 의료 관련 서비스',
    projectCount: 6,
    isPopular: true,
    color: 'red',
  },
  {
    id: 'domain-3',
    name: '금융',
    category: 'domain',
    description: '금융 및 핀테크 서비스',
    projectCount: 5,
    isPopular: true,
    color: 'green',
  },
  {
    id: 'domain-4',
    name: '이커머스',
    category: 'domain',
    description: '온라인 쇼핑 및 거래 플랫폼',
    projectCount: 9,
    isPopular: true,
    color: 'orange',
  },
  {
    id: 'domain-5',
    name: '게임',
    category: 'domain',
    description: '게임 및 엔터테인먼트',
    projectCount: 7,
    isPopular: true,
    color: 'purple',
  },
  {
    id: 'domain-6',
    name: '소셜',
    category: 'domain',
    description: '소셜 네트워킹 및 커뮤니티',
    projectCount: 4,
    isPopular: false,
    color: 'blue',
  },
]

const featureTags: Tag[] = [
  {
    id: 'feature-1',
    name: 'AI',
    category: 'feature',
    description: '인공지능 기술을 활용한 기능',
    projectCount: 12,
    isPopular: true,
    color: 'purple',
  },
  {
    id: 'feature-2',
    name: '협업',
    category: 'feature',
    description: '팀워크와 협업 도구',
    projectCount: 9,
    isPopular: true,
    color: 'blue',
  },
  {
    id: 'feature-3',
    name: '개인화',
    category: 'feature',
    description: '사용자 맞춤형 서비스',
    projectCount: 7,
    isPopular: true,
    color: 'pink',
  },
  {
    id: 'feature-4',
    name: '검색',
    category: 'feature',
    description: '검색 및 필터링 기능',
    projectCount: 15,
    isPopular: true,
    color: 'orange',
  },
  {
    id: 'feature-5',
    name: '인증',
    category: 'feature',
    description: '사용자 인증 및 보안',
    projectCount: 11,
    isPopular: true,
    color: 'red',
  },
  {
    id: 'feature-6',
    name: '알림',
    category: 'feature',
    description: '푸시 알림 및 알림 시스템',
    projectCount: 8,
    isPopular: false,
    color: 'yellow',
  },
]

export const allTags: Tag[] = [...techTags, ...domainTags, ...featureTags]

/**
 * Get all tags
 */
export const getAllTags = (): Tag[] => {
  return allTags
}

/**
 * Get tags by category
 */
export const getTagsByCategory = (category: TagCategory): Tag[] => {
  return allTags.filter((tag) => tag.category === category)
}

/**
 * Get popular tags
 */
export const getPopularTags = (): Tag[] => {
  return allTags.filter((tag) => tag.isPopular)
}

/**
 * Search tags
 */
export const searchTags = (query: string, category?: TagCategory): Tag[] => {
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

/**
 * Get tag statistics
 */
export const getTagStats = () => {
  return {
    total: allTags.length,
    tech: techTags.length,
    domain: domainTags.length,
    feature: featureTags.length,
    popular: allTags.filter((tag) => tag.isPopular).length,
  }
}
