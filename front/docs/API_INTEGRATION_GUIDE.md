# API 통합 가이드

SSArchive API와 프론트엔드를 연결하는 방법을 안내합니다.

## 📁 프로젝트 구조

```
src/
├── shared/
│   ├── api/
│   │   ├── config.ts                 # API 설정 (베이스 URL, 엔드포인트)
│   │   ├── client.ts                 # HTTP 클라이언트 (fetch wrapper)
│   │   ├── authApi.ts                # 인증 API 클라이언트
│   │   └── types/                    # API 타입 정의
│   │       ├── common.ts             # 공통 타입
│   │       ├── auth.ts               # 인증 타입
│   │       ├── project.ts            # 프로젝트 타입
│   │       ├── tag.ts                # 태그 타입
│   │       ├── search.ts             # 검색 타입
│   │       ├── idea.ts               # 아이디어 타입
│   │       └── index.ts              # 타입 통합 export
│   ├── store/
│   │   └── authStore.ts              # 인증 상태 관리 (Zustand)
│   └── hooks/
│       ├── useAuth.ts                # 인증 훅
│       └── useApi.ts                 # API 호출 래퍼 훅
└── feature/
    ├── archive/api/                  # 아카이브 관련 API
    │   ├── projectApi.ts
    │   ├── tagApi.ts
    │   └── searchApi.ts
    └── chat/api/                     # 채팅 관련 API
        └── ideaApi.ts
```

## 🚀 시작하기

### 1. 환경 변수 설정

`.env` 파일을 생성하고 API 서버 URL을 설정합니다:

```bash
cp .env.example .env
```

```.env
VITE_API_BASE_URL=https://dev.ssarchive.site/api
```

### 2. 인증 사용하기

#### 로그인

```tsx
import { useAuth } from '@/shared/hooks/useAuth'

export const LoginPage: React.FC = () => {
  const { login, isLoading, isAuthenticated } = useAuth()

  const handleLogin = async () => {
    const result = await login({
      nickname: 'user',
      password: 'password123',
    })

    if (result.success) {
      console.log('로그인 성공')
    } else {
      console.error('로그인 실패:', result.error)
    }
  }

  if (isAuthenticated) {
    return <div>이미 로그인되어 있습니다</div>
  }

  return (
    <button onClick={handleLogin} disabled={isLoading}>
      {isLoading ? '로그인 중...' : '로그인'}
    </button>
  )
}
```

#### 회원가입

```tsx
const { signup, isLoading } = useAuth()

const handleSignup = async () => {
  const result = await signup({
    nickname: 'newuser',
    password: 'password123',
    name: '홍길동',
  })

  if (result.success) {
    console.log('회원가입 성공')
  } else {
    console.error('회원가입 실패:', result.error)
  }
}
```

#### GitHub 로그인

```tsx
const { loginWithGitHub } = useAuth()

<button onClick={loginWithGitHub}>
  GitHub로 로그인
</button>
```

#### 로그아웃

```tsx
const { logout } = useAuth()

<button onClick={logout}>
  로그아웃
</button>
```

### 3. 프로젝트 목록 조회

#### useApi 훅 사용

```tsx
import { useEffect } from 'react'
import { useApi } from '@/shared/hooks/useApi'
import { getProjects } from '@/feature/archive/api/projectApi'

export const ProjectListPage: React.FC = () => {
  const { data, isLoading, error, execute } = useApi(getProjects)

  useEffect(() => {
    execute({ page: 0, size: 30, sort: 'ordinalDesc' })
  }, [execute])

  if (isLoading) return <div>로딩 중...</div>
  if (error) return <div>에러: {error}</div>
  if (!data) return <div>데이터 없음</div>

  return (
    <div>
      <h1>프로젝트 목록 (총 {data.total}개)</h1>
      {data.items.map((project) => (
        <div key={project.id}>
          <h2>{project.title}</h2>
          <p>{project.summary}</p>
          <p>기수: {project.ordinalNum}기</p>
          <p>트랙: {project.track}</p>
          <p>북마크: {project.bookmarks}개</p>
        </div>
      ))}
    </div>
  )
}
```

#### 직접 API 호출

```tsx
import { useState, useEffect } from 'react'
import { getProjects } from '@/feature/archive/api/projectApi'
import type { ProjectListResponse } from '@/shared/api/types'

export const ProjectListPage: React.FC = () => {
  const [projects, setProjects] = useState<ProjectListResponse | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const loadProjects = async () => {
      const response = await getProjects({ page: 0, size: 30 })

      if (response.ok && response.data) {
        setProjects(response.data)
      }

      setIsLoading(false)
    }

    loadProjects()
  }, [])

  if (isLoading) return <div>로딩 중...</div>
  if (!projects) return <div>데이터 없음</div>

  return <div>{/* 프로젝트 목록 렌더링 */}</div>
}
```

### 4. 프로젝트 검색

```tsx
import { searchProjects } from '@/feature/archive/api/searchApi'
import type { ProjectSearchRequest } from '@/shared/api/types'

const handleSearch = async () => {
  const request: ProjectSearchRequest = {
    tags: [
      { type: 'TECH', name: 'React' },
      { type: 'DOMAIN', name: 'Healthcare' },
    ],
    keyword: '실시간 채팅',
    sort: 'ordinalDesc',
    page: 0,
    size: 30,
  }

  const response = await searchProjects(request)

  if (response.ok && response.data) {
    console.log(`검색 결과: ${response.data.total}개`)
    console.log(response.data.items)
  }
}
```

### 5. 태그 조회

#### 태그 목록

```tsx
import { getTags } from '@/feature/archive/api/tagApi'
import type { TagListResponse } from '@/shared/api/types/tag'

const { data, execute } = useApi(getTags)

useEffect(() => {
  execute({
    page: 0,
    size: 50,
  })
}, [execute])

// 응답 구조
if (data) {
  const tags = data.content // 현재 페이지의 태그 목록
  const totalCount = data.counts.total // 전체 태그 개수 (1272개 등)
  const countsByType = data.counts.byType // 태그 타입별 집계

  console.log(`전체 태그: ${totalCount}개`)
  console.log(`기술 태그: ${countsByType.TECH}개`)
  console.log(`도메인 태그: ${countsByType.DOMAIN}개`)
  console.log(`기능 태그: ${countsByType.FEATURE}개`)
  console.log(`다음 페이지 존재: ${data.hasNext}`)
}
```

**응답 예시**:

```json
{
  "content": [
    {
      "tagUuid": "019a7177-5ec0-7dbd-92f4-6ec9c6f8921e",
      "tagName": "gitlab",
      "tagType": "TECH",
      "description": null,
      "projectCount": 121
    }
  ],
  "hasNext": true,
  "lastId": 0,
  "counts": {
    "total": 1272,
    "byType": {
      "DOMAIN": 83,
      "FEATURE": 510,
      "TECH": 679
    }
  }
}
```

**주요 필드 설명**:

- `content`: 현재 페이지의 태그 목록 배열
- `hasNext`: 다음 페이지 존재 여부 (커서 기반 페이지네이션)
- `lastId`: 다음 조회 시 사용할 커서 값
- `counts.total`: 전체 태그 개수
- `counts.byType`: 태그 타입별 개수 분류

#### 태그 상세

```tsx
import { getTagDetail } from '@/feature/archive/api/tagApi'

const tagUuid = 'some-uuid'
const response = await getTagDetail(tagUuid)

if (response.ok && response.data) {
  console.log('태그명:', response.data.tagName)
  console.log('프로젝트 수:', response.data.projectCount)
  console.log('기수별 사용 추이:', response.data.usageTrend)
  console.log('연관 태그:', response.data.relatedTags)
}
```

#### 태그 자동완성

```tsx
import { getTagSuggest } from '@/feature/archive/api/tagApi'

const handleInputChange = async (input: string) => {
  const response = await getTagSuggest(input)

  if (response.ok && response.data) {
    console.log('자동완성 제안:', response.data)
  }
}
```

### 6. 프로젝트 북마크

```tsx
import {
  createProjectBookmark,
  deleteProjectBookmark,
} from '@/feature/archive/api/projectApi'

// 북마크 추가
const handleBookmark = async (projectUuid: string) => {
  const response = await createProjectBookmark(projectUuid)

  if (response.ok && response.data) {
    console.log('북마크 상태:', response.data.isBookmarked)
  }
}

// 북마크 제거
const handleUnbookmark = async (projectUuid: string) => {
  const response = await deleteProjectBookmark(projectUuid)

  if (response.ok && response.data) {
    console.log('북마크 상태:', response.data.isBookmarked)
  }
}
```

### 7. AI 아이디어 분석

#### 아이디어 생성

```tsx
import { createIdea } from '@/feature/chat/api/ideaApi'

const handleCreateIdea = async () => {
  const response = await createIdea({
    title: '내 프로젝트 아이디어',
    description: '실시간 채팅 기능이 있는 헬스케어 앱을 만들고 싶습니다.',
  })

  if (response.ok) {
    console.log('아이디어 생성 성공 (AI 분석 중)')
  }
}
```

#### 아이디어 상세 조회

```tsx
import { getIdeaDetail } from '@/feature/chat/api/ideaApi'

const ideaUuid = 'some-uuid'
const response = await getIdeaDetail(ideaUuid)

if (response.ok && response.data) {
  console.log('AI 요약:', response.data.aiSummary)
  console.log('유사 프로젝트:', response.data.similarProjects)
  console.log('기술 차별화:', response.data.aiAnalysis.techDifferentiations)
  console.log('확장 방향:', response.data.aiAnalysis.expansionDirections)
  console.log('제약사항:', response.data.aiAnalysis.limitations)
}
```

## 🔒 인증 흐름

### 자동 토큰 주입

HTTP 클라이언트가 자동으로 Authorization 헤더에 토큰을 주입합니다:

```typescript
// src/shared/api/client.ts
function getAuthHeaders(): HeadersInit {
  const token = localStorage.getItem(TOKEN_STORAGE_KEY)
  return token ? { Authorization: `Bearer ${token}` } : {}
}
```

### 토큰 재발급

토큰 만료 시 재발급 API를 호출합니다:

```tsx
import { reissueToken } from '@/shared/api/authApi'
import { useAuthStore } from '@/shared/store/authStore'

const { updateToken } = useAuthStore()

const handleReissueToken = async () => {
  const response = await reissueToken()

  if (response.ok && response.data) {
    updateToken(response.data.accessToken)
  }
}
```

## 📦 타입 안전성

모든 API 호출은 TypeScript 타입으로 보호됩니다:

```tsx
import type {
  ProjectListResponse,
  ProjectSearchRequest,
  TagType,
} from '@/shared/api/types'

// 타입 체크 ✅
const request: ProjectSearchRequest = {
  tags: [{ type: 'TECH', name: 'React' }],
  keyword: '검색어',
}

// 컴파일 에러 ❌
const invalid: ProjectSearchRequest = {
  tags: [{ type: 'INVALID', name: 'React' }], // 타입 오류!
}
```

## 🚨 에러 처리

### API 응답 구조

```typescript
interface ApiResponse<T> {
  data?: T
  error?: ApiError
  status: number
  ok: boolean
}

interface ApiError {
  message: string
  status: number
  details?: unknown
}
```

### 에러 처리 예시

```tsx
const response = await getProjects({ page: 0, size: 30 })

if (response.ok && response.data) {
  // 성공
  console.log(response.data)
} else if (response.error) {
  // 에러
  console.error(`에러 (${response.error.status}): ${response.error.message}`)

  if (response.error.status === 401) {
    // 인증 만료
    console.log('로그인이 필요합니다')
  } else if (response.error.status === 404) {
    // 리소스 없음
    console.log('데이터를 찾을 수 없습니다')
  }
}
```

## 🎯 다음 단계

1. **Mock 데이터 교체**: 기존 `mockData.ts`를 실제 API 호출로 교체
2. **에러 바운더리**: 전역 에러 처리 컴포넌트 추가
3. **로딩 인디케이터**: Suspense 또는 로딩 UI 통합
4. **토스트 알림**: 성공/실패 메시지 UI
5. **API 캐싱**: React Query 또는 SWR 도입 고려
6. **재시도 로직**: 네트워크 에러 시 자동 재시도

## 📚 참고 자료

- [Swagger API 문서](https://dev.ssarchive.site/api/swagger-ui/index.html)
- [OpenAPI 스펙](https://dev.ssarchive.site/api/v3/api-docs)
- [프로젝트 README](../CLAUDE.md)
