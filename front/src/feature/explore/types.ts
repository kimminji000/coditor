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

export interface ExploreFilterState {
  query: string
  selectedTags: Tag[]
}
