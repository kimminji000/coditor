export interface IdeaItem {
  id: string
  category: string // 예: '교육', '커머스'
  cohort: string // 예: '1기', '2기'
  track: '공통' | '특화' | '자율'
  title: string
  summary: string
  tags: string[] // 기술 스택 태그
  topics: string[] // 주제 태그 (블록체인, 중고거래 등)
  views: number
  dateISO: string // YYYY-MM-DD
}

export type TagCategory = 'domain' | 'tech' | 'feature'

export interface Tag {
  id: string
  name: string
  category: TagCategory
}

export type TrackFilter = 'all' | '공통' | '특화' | '자율'

export interface CohortRange {
  start: number
  end: number
  mode: 'start' | 'end'
}

export interface ExploreFilterState {
  query: string
  selectedTags: Tag[]
  trackFilter: TrackFilter
  cohortRange: CohortRange
}

// 프로젝트 상세 정보 관련 타입
export interface ProjectLink {
  type: 'gitlab' | 'github' | 'demo' | 'presentation' | 'documentation'
  label: string
  url: string
}

export interface ProjectFeature {
  id: string
  title: string
  description: string
  technologies: string[]
  implementation: string
}

export interface ProjectDetail extends IdeaItem {
  description: string // 프로젝트 상세 설명
  background: string // 기획 배경
  features: string[] // 특징 (5개)
  links: ProjectLink[] // 프로젝트 링크들
  region: string // 지역
  mainFeatures: ProjectFeature[] // 주요 기능들
  allTags: string[] // 모든 태그 (더보기용)
}

// 프로젝트 상세 정보를 가져오는 함수 타입
export type GetProjectDetail = (id: string) => ProjectDetail | undefined
