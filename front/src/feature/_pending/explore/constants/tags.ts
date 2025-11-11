import type { Tag } from '@/feature/explore/types'

// 도메인 태그 - 프로젝트의 주제 영역
export const domainTags: readonly Tag[] = [
  { id: 'domain-1', name: '교육', category: 'domain' },
  { id: 'domain-2', name: '커머스', category: 'domain' },
  { id: 'domain-3', name: '헬스케어', category: 'domain' },
  { id: 'domain-4', name: '금융', category: 'domain' },
  { id: 'domain-5', name: '소셜 네트워크', category: 'domain' },
  { id: 'domain-6', name: '여행', category: 'domain' },
  { id: 'domain-7', name: '음악', category: 'domain' },
  { id: 'domain-8', name: '게임', category: 'domain' },
  { id: 'domain-9', name: '콘텐츠', category: 'domain' },
  { id: 'domain-10', name: '부동산', category: 'domain' },
  { id: 'domain-11', name: '물류', category: 'domain' },
  { id: 'domain-12', name: '공유경제', category: 'domain' },
  { id: 'domain-13', name: '농업', category: 'domain' },
  { id: 'domain-14', name: '환경', category: 'domain' },
  { id: 'domain-15', name: '스포츠', category: 'domain' },
]

// 기술스택 태그
export const techTags: readonly Tag[] = [
  { id: 'tech-1', name: 'React', category: 'tech' },
  { id: 'tech-2', name: 'Vue', category: 'tech' },
  { id: 'tech-3', name: 'Angular', category: 'tech' },
  { id: 'tech-4', name: 'Svelte', category: 'tech' },
  { id: 'tech-5', name: 'Next.js', category: 'tech' },
  { id: 'tech-6', name: 'Nuxt.js', category: 'tech' },
  { id: 'tech-7', name: 'TypeScript', category: 'tech' },
  { id: 'tech-8', name: 'JavaScript', category: 'tech' },
  { id: 'tech-9', name: 'Python', category: 'tech' },
  { id: 'tech-10', name: 'Java', category: 'tech' },
  { id: 'tech-11', name: 'Spring Boot', category: 'tech' },
  { id: 'tech-12', name: 'Django', category: 'tech' },
  { id: 'tech-13', name: 'Flask', category: 'tech' },
  { id: 'tech-14', name: 'FastAPI', category: 'tech' },
  { id: 'tech-15', name: 'Node.js', category: 'tech' },
  { id: 'tech-16', name: 'Express', category: 'tech' },
  { id: 'tech-17', name: 'NestJS', category: 'tech' },
  { id: 'tech-18', name: 'GraphQL', category: 'tech' },
  { id: 'tech-19', name: 'REST API', category: 'tech' },
  { id: 'tech-20', name: 'MySQL', category: 'tech' },
  { id: 'tech-21', name: 'PostgreSQL', category: 'tech' },
  { id: 'tech-22', name: 'MongoDB', category: 'tech' },
  { id: 'tech-23', name: 'Redis', category: 'tech' },
  { id: 'tech-24', name: 'Docker', category: 'tech' },
  { id: 'tech-25', name: 'Kubernetes', category: 'tech' },
  { id: 'tech-26', name: 'AWS', category: 'tech' },
  { id: 'tech-27', name: 'Azure', category: 'tech' },
  { id: 'tech-28', name: 'GCP', category: 'tech' },
  { id: 'tech-29', name: 'Firebase', category: 'tech' },
  { id: 'tech-30', name: 'TensorFlow', category: 'tech' },
  { id: 'tech-31', name: 'PyTorch', category: 'tech' },
  { id: 'tech-32', name: 'Unity', category: 'tech' },
  { id: 'tech-33', name: 'Unreal Engine', category: 'tech' },
  { id: 'tech-34', name: 'Flutter', category: 'tech' },
  { id: 'tech-35', name: 'React Native', category: 'tech' },
  { id: 'tech-36', name: 'Swift', category: 'tech' },
  { id: 'tech-37', name: 'Kotlin', category: 'tech' },
  { id: 'tech-38', name: 'Go', category: 'tech' },
  { id: 'tech-39', name: 'Rust', category: 'tech' },
  { id: 'tech-40', name: 'C++', category: 'tech' },
]

// 기능 태그 - 프로젝트의 핵심 기능
export const featureTags: readonly Tag[] = [
  { id: 'feature-1', name: '실시간 채팅', category: 'feature' },
  { id: 'feature-2', name: '화상 통화', category: 'feature' },
  { id: 'feature-3', name: '결제 시스템', category: 'feature' },
  { id: 'feature-4', name: '추천 알고리즘', category: 'feature' },
  { id: 'feature-5', name: '검색 엔진', category: 'feature' },
  { id: 'feature-6', name: '사용자 인증', category: 'feature' },
  { id: 'feature-7', name: '소셜 로그인', category: 'feature' },
  { id: 'feature-8', name: '파일 업로드', category: 'feature' },
  { id: 'feature-9', name: '이미지 처리', category: 'feature' },
  { id: 'feature-10', name: '동영상 스트리밍', category: 'feature' },
  { id: 'feature-11', name: '알림 시스템', category: 'feature' },
  { id: 'feature-12', name: '푸시 알림', category: 'feature' },
  { id: 'feature-13', name: '지도 서비스', category: 'feature' },
  { id: 'feature-14', name: '위치 기반 서비스', category: 'feature' },
  { id: 'feature-15', name: '데이터 시각화', category: 'feature' },
  { id: 'feature-16', name: '대시보드', category: 'feature' },
  { id: 'feature-17', name: '리포트 생성', category: 'feature' },
  { id: 'feature-18', name: 'AI 챗봇', category: 'feature' },
  { id: 'feature-19', name: '음성 인식', category: 'feature' },
  { id: 'feature-20', name: '이미지 인식', category: 'feature' },
  { id: 'feature-21', name: '자연어 처리', category: 'feature' },
  { id: 'feature-22', name: '블록체인', category: 'feature' },
  { id: 'feature-23', name: 'NFT', category: 'feature' },
  { id: 'feature-24', name: '스마트 컨트랙트', category: 'feature' },
  { id: 'feature-25', name: 'IoT 연동', category: 'feature' },
  { id: 'feature-26', name: '다국어 지원', category: 'feature' },
  { id: 'feature-27', name: '다크 모드', category: 'feature' },
  { id: 'feature-28', name: '접근성', category: 'feature' },
  { id: 'feature-29', name: '반응형 디자인', category: 'feature' },
  { id: 'feature-30', name: 'PWA', category: 'feature' },
]

// 모든 태그를 하나의 배열로 통합
export const allTags: readonly Tag[] = [
  ...domainTags,
  ...techTags,
  ...featureTags,
]

// 카테고리별 태그 검색
export const getTagsByCategory = (
  category: Tag['category'],
): readonly Tag[] => {
  return allTags.filter((tag) => tag.category === category)
}

// 태그 이름으로 검색 (자동완성용)
export const searchTags = (query: string): readonly Tag[] => {
  const lowerQuery = query.toLowerCase().trim()
  if (!lowerQuery) return []

  return allTags.filter((tag) => tag.name.toLowerCase().includes(lowerQuery))
}

// 카테고리 한글명
export const categoryLabels: Record<Tag['category'], string> = {
  domain: '도메인',
  tech: '기술스택',
  feature: '기능',
}
