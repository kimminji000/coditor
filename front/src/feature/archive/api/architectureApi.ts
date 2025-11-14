import { get } from '@/shared/api/client'
import type {
  ArchitectureResponse,
  ArchitectureListResponse,
  MermaidDiagramResponse,
} from '@/shared/api/types/architecture'

/**
 * 모든 아키텍처 다이어그램 조회
 * @param page 페이지 번호 (0부터 시작)
 * @param size 페이지당 항목 수
 */
export const getArchitectures = async (page = 0, size = 10) => {
  return get<ArchitectureListResponse>('/architecture', { page, size })
}

/**
 * 특정 아키텍처 다이어그램 조회
 * @param diagramId 다이어그램 ID
 */
export const getArchitectureDetail = async (diagramId: string) => {
  return get<ArchitectureResponse>(`/architecture/${diagramId}`)
}

/**
 * 아키텍처 이름으로 조회 (검색)
 * @param keyword 검색 키워드
 */
export const searchArchitectures = async (keyword: string) => {
  return get<ArchitectureListResponse>('/architecture/search', { keyword })
}

/**
 * Mermaid 다이어그램 콘텐츠 직접 조회
 * @param diagramId 다이어그램 ID
 */
export const getMermaidContent = async (diagramId: string) => {
  return get<MermaidDiagramResponse>(`/architecture/${diagramId}/mermaid`)
}
