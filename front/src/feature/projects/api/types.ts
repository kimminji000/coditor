/**
 * Projects 피처 API 요청/응답 타입
 */

export interface GetProjectsParams {
  page?: number
  size?: number
  sort?: string
}

export interface ProjectDetailResponse {
  projectUuid: string
  title: string
  summary?: string
  description?: string
  ordinalNum: number
  track: string
  projectTags?: Array<{
    tagUuid: string
    tagName: string
    tagType: string
  }>
  projectCharacteristics?: string[]
  projectFeatures?: Array<{
    name: string
    description?: string
    techDescription?: string
    techTags?: Array<
      | {
          tagUuid: string
          tagName: string
          tagType: string
        }
      | string
    >
    technologies?:
      | Array<{
          tagUuid: string
          tagName: string
          tagType: string
        }>
      | string[]
  }>
  link?: string
  presentationLink?: string
  uccLink?: string
  viewCount?: number
  planningBackground?: string
  limitation?: string
  extensibility?: string
  target?: string
}
