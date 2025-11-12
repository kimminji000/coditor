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

`.env` 파일을 생성하고 필요한 환경 변수를 설정합니다:

```bash
cp .env.example .env
```

**필수 환경 변수**:

```.env
# API 서버 주소 (필수)
VITE_API_BASE_URL=https://dev.ssarchive.site/api

# GitHub OAuth 리다이렉트 URI (권장, 환경마다 다를 수 있음)
VITE_GITHUB_REDIRECT_URI=http://localhost:5173/auth/callback
```

**환경 변수 설명**:

| 변수명 | 설명 | 필수 | 예시 | 관리 위치 |
|--------|------|-----|------|----------|
| `VITE_API_BASE_URL` | SSArchive 백엔드 API 주소 | ✅ | `https://dev.ssarchive.site/api` | 프론트엔드 `.env` |
| `VITE_GITHUB_REDIRECT_URI` | GitHub OAuth 콜백 주소 (환경별로 다름) | ⚠️ | `http://localhost:5173/auth/callback` | 프론트엔드 `.env` |
| `GITHUB_TOKEN` | GitHub API 토큰 (**백엔드에서만**) | ✅ | `ghp_...` | 백엔드 환경변수 |
| `GITHUB_CLIENT_ID` | GitHub OAuth 클라이언트 ID | ✅ | `Xxxxxxxxxxxxxxx` | 백엔드 환경변수 |
| `GITHUB_CLIENT_SECRET` | GitHub OAuth 클라이언트 시크릿 | ✅ | `xxxxxxxxxxxxxxx` | 백엔드 환경변수 |

⚠️ **중요**: `GITHUB_TOKEN` 같은 민감 정보는 **절대 프론트엔드 환경변수로 관리하면 안 됩니다!**

```
❌ 위험함 - 브라우저에 노출됨:
VITE_GITHUB_TOKEN=ghp_xxx  // 개발자 도구에서 볼 수 있음

✅ 안전함 - 백엔드에서만 관리:
// 백엔드 서버의 환경변수
GITHUB_TOKEN=ghp_xxx       // 브라우저에 노출 안 됨
```

⚠️ **중요**: Vite 환경 변수는 **따옴표를 포함하지 않아야** 합니다.

```env
# ❌ 잘못된 설정 (따옴표 포함)
VITE_API_BASE_URL="https://dev.ssarchive.site/api"

# ✅ 올바른 설정 (따옴표 없음)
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

#### GitHub 소셜 로그인

GitHub OAuth2를 통한 소셜 로그인 완전 가이드입니다.

##### 1️⃣ GitHub 로그인 초기화

```tsx
const { loginWithGitHub } = useAuth()

<button onClick={loginWithGitHub}>
  GitHub로 로그인
</button>
```

이 함수는 다음 과정을 자동으로 처리합니다:
- SSArchive 백엔드의 `/auth/login/github` 엔드포인트로 리다이렉트
- GitHub OAuth 인증 페이지로 사용자 이동
- 사용자가 SSArchive 앱 접근 승인

##### 2️⃣ GitHub 콜백 페이지 구현

GitHub 로그인 후 리다이렉트되는 콜백 페이지가 필요합니다. (예: `/auth/callback`)

```tsx
// src/feature/auth/pages/AuthCallbackPage.tsx
import { useEffect } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { useAuth } from '@/shared/hooks/useAuth'

export const AuthCallbackPage: React.FC = () => {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const { exchangeCode, isLoading, error } = useAuth()

  useEffect(() => {
    const code = searchParams.get('code')
    const state = searchParams.get('state')

    if (!code) {
      // 코드 없음 = 사용자가 승인 거부
      navigate('/auth/login')
      return
    }

    // Step 2: 인증 코드를 토큰으로 교환
    const handleExchange = async () => {
      const result = await exchangeCode(code)

      if (result.success) {
        // 로그인 성공 → 메인 페이지로 이동
        navigate('/')
      } else {
        // 로그인 실패
        console.error('로그인 실패:', result.error)
        navigate('/auth/login?error=exchange_failed')
      }
    }

    handleExchange()
  }, [searchParams, navigate, exchangeCode])

  if (isLoading) {
    return <div className="flex items-center justify-center min-h-screen">로그인 중...</div>
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen gap-4">
        <p className="text-red-500">로그인 실패</p>
        <p className="text-gray-600">{error}</p>
      </div>
    )
  }

  return <div />
}
```

##### 3️⃣ 인증 코드 교환 API: `/auth/exchange`

GitHub에서 받은 인증 코드를 액세스 토큰으로 교환합니다.

**엔드포인트**: `POST /auth/exchange`

**요청**:
```json
{
  "code": "gho_16C7e42F292c6912E7710c838347Ae178B4a"
}
```

**응답 (200 OK)**:
```json
{
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "userUuid": "550e8400-e29b-41d4-a716-446655440000",
  "nickname": "john_doe",
  "name": "John Doe"
}
```

**응답 필드**:
- `accessToken` (JWT): 향후 API 요청에 사용할 Bearer 토큰
- `userUuid`: 사용자 고유 ID (UUID)
- `nickname`: GitHub 사용자명
- `name`: GitHub 실명

##### 4️⃣ useAuth 훅 구현

```tsx
import { useAuthStore } from '@/shared/store/authStore'
import { exchangeCode as exchangeCodeApi } from '@/shared/api/authApi'

export const useAuth = () => {
  const { token, user, setUser, setToken } = useAuthStore()

  // GitHub 로그인 초기화
  const loginWithGitHub = () => {
    // 백엔드의 /auth/login/github로 리다이렉트
    window.location.href = `${import.meta.env.VITE_API_BASE_URL}/auth/login/github`
  }

  // GitHub 인증 코드 교환
  const exchangeCode = async (code: string) => {
    try {
      const response = await exchangeCodeApi({ code })

      if (response.ok && response.data) {
        // 토큰 저장 (자동으로 localStorage에 저장됨)
        setToken(response.data.accessToken)

        // 사용자 정보 저장
        setUser({
          uuid: response.data.userUuid,
          nickname: response.data.nickname,
          name: response.data.name,
        })

        return { success: true }
      } else {
        return { success: false, error: response.error?.message }
      }
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : '알 수 없는 오류',
      }
    }
  }

  return {
    loginWithGitHub,
    exchangeCode,
    token,
    user,
  }
}
```

##### 5️⃣ 라우트 설정

```tsx
// src/main.tsx
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { AuthCallbackPage } from '@/feature/auth/pages/AuthCallbackPage'
import { ArchivePage } from '@/feature/archive/pages/ArchivePage'

const router = createBrowserRouter([
  {
    path: '/auth/callback',
    element: <AuthCallbackPage />,
  },
  {
    path: '/',
    element: <ArchivePage />,
  },
  // ... 다른 라우트
])

export default function App() {
  return <RouterProvider router={router} />
}
```

##### 6️⃣ GitHub OAuth 설정 (백엔드)

**백엔드 환경 변수** (`.env` 또는 서버 환경설정):

```env
# GitHub OAuth 앱 정보
GITHUB_CLIENT_ID=your_github_app_client_id
GITHUB_CLIENT_SECRET=your_github_app_client_secret

# GitHub API 토큰 (선택사항, GitHub API 직접 호출 시)
GITHUB_TOKEN=ghp_your_personal_access_token

# OAuth 리다이렉트 설정
GITHUB_REDIRECT_URI=https://dev.ssarchive.site/auth/callback
```

**GitHub App 설정 (GitHub Settings)**:

1. GitHub 계정 → Settings → Developer settings → OAuth Apps
2. "New OAuth App" 클릭
3. 다음 정보 입력:
   - **Application name**: SSArchive
   - **Homepage URL**: `https://dev.ssarchive.site`
   - **Authorization callback URL**: `https://dev.ssarchive.site/auth/callback`
   - **Scopes** (권한): `user:email`, `read:user`

4. 생성된 앱에서:
   - `Client ID` → `GITHUB_CLIENT_ID` 환경변수에 저장
   - `Client Secret` → `GITHUB_CLIENT_SECRET` 환경변수에 저장

**참고**:
- `GITHUB_CLIENT_ID`, `GITHUB_CLIENT_SECRET`: 백엔드의 OAuth 서버에서만 사용
- `GITHUB_REDIRECT_URI`: 프론트엔드의 `VITE_GITHUB_REDIRECT_URI`와 동일해야 함
- `GITHUB_TOKEN`: 옵션. GitHub API를 직접 호출할 때만 필요 (예: 추가 사용자 정보 조회)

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

### 7. GitHub 저장소 API 통합

GitHub 사용자의 레포지토리 정보를 조회합니다. **인증이 필요하며**, GitHub 토큰을 `X-GitHub-Token` 헤더로 전달해야 합니다.

#### 사용자 레포지토리 목록 조회

GitHub에서 인증한 사용자의 모든 레포지토리를 조회합니다.

**엔드포인트**: `GET /github/repos`

**권한**: Bearer 토큰 필수 (로그인한 사용자)

**응답 (200 OK)**:
```json
[
  {
    "id": 123456789,
    "name": "my-project",
    "fork": false,
    "archived": false,
    "private": false,
    "full_name": "john_doe/my-project",
    "description": "My awesome project",
    "html_url": "https://github.com/john_doe/my-project",
    "homepage": "https://my-project.com",
    "visibility": "public",
    "stargazers_count": 42,
    "forks_count": 5,
    "watchers_count": 10,
    "open_issues_count": 3,
    "language": "TypeScript",
    "default_branch": "main",
    "topics": ["react", "typescript", "vite"],
    "license": {
      "name": "MIT",
      "spdx_id": "MIT"
    },
    "created_at": "2023-01-15T10:30:00Z",
    "updated_at": "2024-11-10T15:45:00Z",
    "pushed_at": "2024-11-10T14:20:00Z",
    "owner": {
      "login": "john_doe",
      "avatar_url": "https://avatars.githubusercontent.com/u/12345?v=4"
    }
  }
]
```

**응답 필드 설명**:
- `id`: GitHub 레포지토리 ID
- `name`: 레포 이름
- `fork`: 포크 여부
- `archived`: 아카이브 여부
- `private`: 비공개 여부
- `full_name`: 소유자/레포명 형식
- `description`: 레포 설명
- `html_url`: GitHub 웹 페이지 URL
- `visibility`: 공개 범위 (public/private)
- `stargazers_count`: 스타 개수
- `forks_count`: 포크 수
- `language`: 주 프로그래밍 언어
- `topics`: 주제 태그 배열
- `owner`: 레포 소유자 정보

**구현 예시**:
```tsx
import { useState, useEffect } from 'react'
import { getGitHubRepos } from '@/feature/archive/api/githubApi'

export const GitHubReposPage: React.FC = () => {
  const [repos, setRepos] = useState<GitHubRepo[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const loadRepos = async () => {
      const response = await getGitHubRepos()

      if (response.ok && response.data) {
        setRepos(response.data)
      } else {
        setError(response.error?.message || '레포 조회 실패')
      }

      setIsLoading(false)
    }

    loadRepos()
  }, [])

  if (isLoading) return <div>로딩 중...</div>
  if (error) return <div className="text-red-500">에러: {error}</div>
  if (!repos.length) return <div>레포가 없습니다</div>

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {repos.map((repo) => (
        <div key={repo.id} className="border rounded-lg p-4">
          <h3 className="text-lg font-semibold">{repo.name}</h3>
          <p className="text-gray-600">{repo.description}</p>
          <div className="mt-3 flex gap-4 text-sm text-gray-500">
            <span>⭐ {repo.stargazers_count}</span>
            <span>🔀 {repo.forks_count}</span>
            <span>🐛 {repo.open_issues_count}</span>
          </div>
          {repo.language && (
            <p className="mt-2 text-xs text-gray-500">
              언어: <span className="font-semibold">{repo.language}</span>
            </p>
          )}
          <a
            href={repo.html_url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-block text-blue-500 hover:underline"
          >
            GitHub에서 보기 →
          </a>
        </div>
      ))}
    </div>
  )
}
```

#### 특정 레포지토리 상세 정보

소유자와 레포 이름으로 특정 레포의 상세 정보를 조회합니다.

**엔드포인트**: `GET /github/repos/{owner}/{repoName}`

**경로 매개변수**:
- `owner` (required): 레포 소유자 (예: `torvalds`)
- `repoName` (required): 레포 이름 (예: `linux`)

**응답 (200 OK)**: 위의 레포지토리 목록 응답과 동일한 구조

**구현 예시**:
```tsx
import { useState, useEffect } from 'react'
import { getGitHubRepoDetail } from '@/feature/archive/api/githubApi'

interface RepoDetailPageProps {
  owner: string
  repoName: string
}

export const GitHubRepoDetailPage: React.FC<RepoDetailPageProps> = ({
  owner,
  repoName,
}) => {
  const [repo, setRepo] = useState<GitHubRepoDetail | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const loadRepoDetail = async () => {
      const response = await getGitHubRepoDetail(owner, repoName)

      if (response.ok && response.data) {
        setRepo(response.data)
      } else {
        setError(response.error?.message || '레포 조회 실패')
      }

      setIsLoading(false)
    }

    loadRepoDetail()
  }, [owner, repoName])

  if (isLoading) return <div>로딩 중...</div>
  if (error) return <div className="text-red-500">에러: {error}</div>
  if (!repo) return <div>레포를 찾을 수 없습니다</div>

  return (
    <div className="max-w-2xl mx-auto p-6">
      <div className="flex items-center gap-4 mb-6">
        <img
          src={repo.owner.avatar_url}
          alt={repo.owner.login}
          className="w-16 h-16 rounded-full"
        />
        <div>
          <h1 className="text-3xl font-bold">{repo.name}</h1>
          <p className="text-gray-600">{repo.owner.login}</p>
        </div>
      </div>

      <p className="text-lg mb-6">{repo.description}</p>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-gray-50 p-4 rounded">
          <div className="text-2xl font-bold">{repo.stargazers_count}</div>
          <div className="text-sm text-gray-600">Stars</div>
        </div>
        <div className="bg-gray-50 p-4 rounded">
          <div className="text-2xl font-bold">{repo.forks_count}</div>
          <div className="text-sm text-gray-600">Forks</div>
        </div>
        <div className="bg-gray-50 p-4 rounded">
          <div className="text-2xl font-bold">{repo.open_issues_count}</div>
          <div className="text-sm text-gray-600">Issues</div>
        </div>
        <div className="bg-gray-50 p-4 rounded">
          <div className="text-lg font-bold">{repo.language || 'N/A'}</div>
          <div className="text-sm text-gray-600">Language</div>
        </div>
      </div>

      <div className="space-y-4">
        <div>
          <h3 className="font-semibold mb-2">주제 (Topics)</h3>
          <div className="flex flex-wrap gap-2">
            {repo.topics.map((topic) => (
              <span
                key={topic}
                className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm"
              >
                {topic}
              </span>
            ))}
          </div>
        </div>

        {repo.license && (
          <div>
            <h3 className="font-semibold mb-2">라이선스</h3>
            <p className="text-gray-700">{repo.license.name}</p>
          </div>
        )}

        <div>
          <h3 className="font-semibold mb-2">생성 날짜</h3>
          <p className="text-gray-700">{new Date(repo.created_at).toLocaleDateString('ko-KR')}</p>
        </div>

        <div>
          <h3 className="font-semibold mb-2">마지막 업데이트</h3>
          <p className="text-gray-700">{new Date(repo.updated_at).toLocaleDateString('ko-KR')}</p>
        </div>

        <div>
          <h3 className="font-semibold mb-2">마지막 푸시</h3>
          <p className="text-gray-700">{new Date(repo.pushed_at).toLocaleDateString('ko-KR')}</p>
        </div>
      </div>

      <a
        href={repo.html_url}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-8 inline-block px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
      >
        GitHub에서 열기
      </a>
    </div>
  )
}
```

**API 클라이언트 구현**:
```typescript
// src/feature/archive/api/githubApi.ts
import { apiClient } from '@/shared/api/client'
import type { GitHubRepo, GitHubRepoDetail } from '@/shared/api/types'

export const getGitHubRepos = async () => {
  return apiClient.get<GitHubRepo[]>('/github/repos')
}

export const getGitHubRepoDetail = async (owner: string, repoName: string) => {
  return apiClient.get<GitHubRepoDetail>(`/github/repos/${owner}/${repoName}`)
}
```

**타입 정의**:
```typescript
// src/shared/api/types/github.ts
export interface GitHubRepo {
  id: number
  name: string
  fork: boolean
  archived: boolean
  private: boolean
  full_name: string
  description: string
  html_url: string
  homepage: string
  visibility: string
  stargazers_count: number
  forks_count: number
  watchers_count: number
  open_issues_count: number
  language: string | null
  default_branch: string
  topics: string[]
  license: {
    name: string
    spdx_id: string
  } | null
  created_at: string
  updated_at: string
  pushed_at: string
  owner: {
    login: string
    avatar_url: string
  }
}

export type GitHubRepoDetail = GitHubRepo
```

### 8. AI 아이디어 분석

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

### 필수 구현 항목

1. **GitHub OAuth 콜백 페이지**: `/auth/callback` 페이지 생성
   - 인증 코드 수신 및 토큰 교환
   - 사용자 정보 저장

2. **라우트 설정**: GitHub 콜백 라우트 추가
   - `/auth/callback` → `AuthCallbackPage`

3. **Mock 데이터 교체**: 기존 `mockData.ts`를 실제 API 호출로 교체
   - 프로젝트 목록
   - 태그 조회
   - 검색 기능

### 권장 개선 사항

4. **GitHub API 클라이언트**: GitHub 저장소 API 통합
   - `src/feature/archive/api/githubApi.ts` 생성
   - 사용자 레포 목록 조회
   - 특정 레포 상세정보

5. **에러 바운더리**: 전역 에러 처리 컴포넌트 추가
   - 401 (Unauthorized) 처리 → 로그인 페이지 이동
   - 429 (Too Many Requests) 처리 → 재시도 로직
   - 기타 에러 처리

6. **로딩 인디케이터**: Suspense 또는 로딩 UI 통합
   - 데이터 페칭 중 로딩 상태 표시

7. **토스트 알림**: 성공/실패 메시지 UI
   - 로그인 성공/실패
   - 북마크 추가/제거
   - API 에러 메시지

8. **API 캐싱**: React Query 또는 SWR 도입 고려
   - 동일한 데이터 중복 요청 방지
   - 오프라인 캐시 지원

9. **재시도 로직**: 네트워크 에러 시 자동 재시도
   - 지수 백오프 재시도
   - 최대 재시도 횟수 제한

## 📚 참고 자료

- [Swagger API 문서](https://dev.ssarchive.site/api/swagger-ui/index.html)
- [OpenAPI 스펙](https://dev.ssarchive.site/api/v3/api-docs)
- [프로젝트 README](../CLAUDE.md)
