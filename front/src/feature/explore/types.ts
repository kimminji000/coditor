export interface IdeaItem {
  id: string
  category: string // 예: '교육', '커머스'
  cohort: string // 예: '윗 1기'
  title: string
  summary: string
  tags: string[] // 기술 스택 태그
  topics: string[] // 주제 태그 (블록체인, 중고거래 등)
  views: number
  dateISO: string // YYYY-MM-DD
}

export interface ExploreFilterState {
  query: string
}

export const mockIdeas: readonly IdeaItem[] = [
  {
    id: '1',
    category: '교육',
    cohort: '1기',
    title: 'AI 기반 개인 맞춤형 학습 플랫폼',
    summary:
      '학생들의 학습 패턴과 성과를 AI로 분석합니다. 개인화된 학습 경로와 실시간 피드백을 제공합니다.',
    tags: ['React', 'Python', 'TensorFlow', 'FastAPI'],
    topics: ['AI', '교육', '개인화', '+1'],
    views: 246,
    dateISO: '2025-10-22',
  },
  {
    id: '2',
    category: '헬스케어',
    cohort: '2기',
    title: '실시간 건강 모니터링 웨어러블 앱',
    summary:
      '스마트워치와 연동하여 심박수, 혈압, 수면 패턴을 실시간 모니터링합니다. 이상 징후를 감지합니다.',
    tags: ['React Native', 'Node.js', 'MongoDB', 'TensorFlow Lite'],
    topics: ['웨어러블', '건강', 'IoT', '+1'],
    views: 189,
    dateISO: '2025-10-22',
  },
  {
    id: '3',
    category: '커머스',
    cohort: '1기',
    title: '블록체인 기반 중고거래 플랫폼',
    summary:
      '블록체인 기술로 중고 거래의 신뢰성을 높입니다. 스마트 컨트랙트로 안전한 에스크로 서비스를 제공합니다.',
    tags: ['Next.js', 'Solidity', 'Ethereum', 'IPFS'],
    topics: ['블록체인', '중고거래', 'P2P', '+1'],
    views: 168,
    dateISO: '2025-10-22',
  },
  {
    id: '4',
    category: '소셜',
    cohort: '3기',
    title: '소셜 독서 커뮤니티 플랫폼',
    summary:
      '독서 기록을 공유하고 AI가 취향을 분석하여 도서를 추천합니다. 같은 책을 읽는 사람들과 토론할 수 있습니다.',
    tags: ['Vue.js', 'Django', 'Redis'],
    topics: ['독서', '커뮤니티', 'AI추천', '+1'],
    views: 156,
    dateISO: '2025-10-22',
  },
  {
    id: '5',
    category: '생산성',
    cohort: '2기',
    title: '팀 협업 생산성 관리 툴',
    summary:
      '프로젝트 관리, 시간 추적, 문서 협업을 하나의 플랫폼에서 제공합니다. AI가 업무 패턴을 분석하여 최적화 방안을 제안합니다.',
    tags: ['React', 'Node.js', 'GraphQL'],
    topics: ['협업', '프로젝트관리', '생산성', '+1'],
    views: 203,
    dateISO: '2025-10-22',
  },
  {
    id: '6',
    category: '엔터테인먼트',
    cohort: '1기',
    title: 'AR 기반 인테리어 시뮬레이션',
    summary:
      '증강현실(AR)로 실제 공간에 가구를 가상으로 배치해봅니다. AI가 공간 활용을 최적화하는 인테리어를 추천합니다.',
    tags: ['Unity', 'ARKit', 'ARCore', 'Three.js'],
    topics: ['AR', '인테리어', '3D', '+1'],
    views: 178,
    dateISO: '2025-10-22',
  },
]
