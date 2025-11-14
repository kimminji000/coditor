/**
 * Tags 피처 API 요청/응답 타입
 */

import type { TagType } from '@/shared/api/types/common'

export interface GetTagsParams {
  tagType?: TagType
  page?: number
  size: number
  sort?: string[]
  lastId?: number
}
