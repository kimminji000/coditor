/**
 * API 타입 통합 export
 *
 * 모든 API 관련 타입을 한 곳에서 import 할 수 있도록 합니다.
 */

// 공통 타입
export type {
  ApiError,
  ApiRequestOptions,
  ApiResponse,
  CursorPageableResponse,
  HttpMethod,
  Pageable,
  PageableResponse,
  ProjectTrack,
  SimpleTagDTO,
  Tag,
  TagChip,
  TagType,
} from './common'

// 인증 타입
export type {
  LoginRequest,
  LoginResponse,
  ReissueTokenResponse,
  SignupRequest,
  SignupResponse,
  UserInfo,
} from './auth'

// 프로젝트 타입
export type {
  MatchingPointDTO,
  ProjectBookmarkResponse,
  ProjectCreateRequest,
  ProjectCreateResponse,
  ProjectDTO,
  ProjectFeatureRequest,
  ProjectItem,
  ProjectListResponse,
  ProjectTagsRequest,
} from './project'

// 태그 타입
export type {
  ProjectForTagResponse,
  ProjectListByTagResponse,
  RelatedTagResponse,
  TagDetailResponse,
  TagDocument,
  TagListResponse,
  TagSummaryResponse,
  UsageTrendResponse,
} from './tag'

// 검색 타입
export type { ProjectSearchRequest, ProjectSearchResponse } from './search'

// 아이디어 타입
export type {
  AiAnalysisDTO,
  DescriptionDTO,
  ExpansionDirectionDTO,
  IdeaCreateRequest,
  IdeaDetailResponse,
  LimitationDTO,
  ReferenceProjectDTO,
  SimilarProjectDTO,
  TechDifferentiationsDTO,
} from './idea'
