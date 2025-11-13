# API 마이그레이션 예시

기존 Mock 데이터를 실제 API 호출로 교체하는 예시입니다.

## 1️⃣ useProjects 훅 마이그레이션

### 🔴 이전 코드 (Mock 데이터 사용)

```tsx
// src/feature/archive/hooks/useProjects.ts (기존)
import { MOCK_PROJECTS } from '../constants/mockData'

export const useProjects = ({ filters, delay = 300 }: UseProjectsOptions) => {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, delay)
    return () => clearTimeout(timer)
  }, [delay])

  const filteredProjects = useMemo(() => {
    let results = MOCK_PROJECTS
    // 클라이언트 측 필터링...
    return results
  }, [filters])

  return {
    projects: filteredProjects,
    isLoading,
    totalCount: MOCK_PROJECTS.length,
    filteredCount: filteredProjects.length,
  }
}
```

### 🟢 새 코드 (API 사용)

```tsx
// src/feature/archive/hooks/useProjects.ts (API 연동)
import { useCallback, useEffect, useState } from 'react'

import { getProjects } from '@/feature/archive/api/projectApi'
import { searchProjects } from '@/feature/archive/api/searchApi'
import type { ProjectItem, ProjectSearchRequest } from '@/shared/api/types'

interface UseProjectsOptions {
  filters: FilterState
  page?: number
  size?: number
}

export const useProjects = ({
  filters,
  page = 0,
  size = 30,
}: UseProjectsOptions) => {
  const [projects, setProjects] = useState<ProjectItem[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [totalCount, setTotalCount] = useState(0)

  // API 호출 함수
  const fetchProjects = useCallback(async () => {
    setIsLoading(true)
    setError(null)

    try {
      // 필터가 있으면 검색 API, 없으면 목록 API 사용
      const hasFilters =
        filters.technologies.length > 0 ||
        filters.projectTypes.length > 0 ||
        filters.searchQuery.trim().length > 0

      if (hasFilters) {
        // 검색 API 사용
        const request: ProjectSearchRequest = {
          tags: filters.technologies.map((techId) => ({
            type: 'TECH',
            name: techId, // 실제로는 ID -> name 매핑 필요
          })),
          keyword: filters.searchQuery,
          sort: 'ordinalDesc',
          page,
          size,
        }

        const response = await searchProjects(request)

        if (response.ok && response.data) {
          setProjects(response.data.items)
          setTotalCount(response.data.total)
        } else {
          setError(response.error?.message || '검색에 실패했습니다')
        }
      } else {
        // 목록 API 사용
        const response = await getProjects({
          page,
          size,
          sort: 'ordinalDesc',
        })

        if (response.ok && response.data) {
          setProjects(response.data.items)
          setTotalCount(response.data.total)
        } else {
          setError(response.error?.message || '프로젝트 조회에 실패했습니다')
        }
      }
    } catch (err) {
      setError('네트워크 오류가 발생했습니다')
    } finally {
      setIsLoading(false)
    }
  }, [filters, page, size])

  // 필터 변경 시 API 호출
  useEffect(() => {
    fetchProjects()
  }, [fetchProjects])

  // 재시도
  const retry = useCallback(() => {
    fetchProjects()
  }, [fetchProjects])

  return {
    projects,
    isLoading,
    error,
    retry,
    totalCount,
    filteredCount: projects.length,
  }
}
```

## 2️⃣ ArchivePage 컴포넌트 수정

### 변경사항

```tsx
// src/feature/archive/pages/ArchivePage.tsx

// Before: Mock 데이터 사용
const { projects, isLoading, totalCount, filteredCount } = useProjects({
  filters,
})

// After: API 사용 (동일한 인터페이스)
const { projects, isLoading, error, retry, totalCount, filteredCount } =
  useProjects({
    filters,
    page: 0, // 페이지네이션 추가
    size: 30,
  })

// 에러 처리 추가
{
  error && (
    <div className="text-center py-12">
      <p className="text-red-500 mb-4">{error}</p>
      <button
        onClick={retry}
        className="px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600"
      >
        다시 시도
      </button>
    </div>
  )
}
```

## 3️⃣ 프로젝트 상세 페이지

### ArchiveProjectDetailPage 마이그레이션

```tsx
// src/feature/archive/pages/ArchiveProjectDetailPage.tsx

import { useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { useApi } from '@/shared/hooks/useApi'
import { getProjectDetail } from '@/feature/archive/api/projectApi'

export const ArchiveProjectDetailPage: React.FC = () => {
  const { projectId } = useParams<{ projectId: string }>()
  const { data: project, isLoading, error, execute } = useApi(getProjectDetail)

  useEffect(() => {
    if (projectId) {
      execute(projectId)
    }
  }, [projectId, execute])

  if (isLoading) {
    return <div>로딩 중...</div>
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <p className="text-red-500">{error}</p>
      </div>
    )
  }

  if (!project) {
    return <div>프로젝트를 찾을 수 없습니다</div>
  }

  return (
    <div>
      {/* 프로젝트 상세 정보 렌더링 */}
      <h1>{project.title}</h1>
      <p>{project.summary}</p>
      {/* ... */}
    </div>
  )
}
```

## 4️⃣ 태그 필터 컴포넌트

### FilterPanel 마이그레이션

```tsx
// src/feature/archive/components/FilterPanel.tsx

import { useEffect } from 'react'
import { useApi } from '@/shared/hooks/useApi'
import { getTags } from '@/feature/archive/api/tagApi'
import type { TagType } from '@/shared/api/types'

export const FilterPanel: React.FC<FilterPanelProps> = ({ ... }) => {
  // 기술 스택 태그 조회
  const { data: techTags, execute: fetchTechTags } = useApi(getTags)

  // 도메인 태그 조회
  const { data: domainTags, execute: fetchDomainTags } = useApi(getTags)

  useEffect(() => {
    fetchTechTags({ tagType: 'TECH' as TagType, page: 0, size: 50 })
    fetchDomainTags({ tagType: 'DOMAIN' as TagType, page: 0, size: 50 })
  }, [fetchTechTags, fetchDomainTags])

  return (
    <div>
      {/* 기술 스택 필터 */}
      {techTags?.content.map((tag) => (
        <button key={tag.tagUuid} onClick={() => toggleTag(tag.tagUuid)}>
          {tag.tagName} ({tag.projectCount})
        </button>
      ))}

      {/* 도메인 필터 */}
      {domainTags?.content.map((tag) => (
        <button key={tag.tagUuid} onClick={() => toggleTag(tag.tagUuid)}>
          {tag.tagName} ({tag.projectCount})
        </button>
      ))}
    </div>
  )
}
```

## 5️⃣ AI 아이디어 분석

### DashboardPage에서 아이디어 생성

```tsx
// src/feature/chat/pages/DashboardPage.tsx

import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { createIdea } from '@/feature/chat/api/ideaApi'
import type { IdeaCreateRequest } from '@/shared/api/types'

export const DashboardPage: React.FC = () => {
  const navigate = useNavigate()
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async () => {
    if (!description.trim()) {
      setError('아이디어 설명을 입력해주세요')
      return
    }

    setIsSubmitting(true)
    setError(null)

    const request: IdeaCreateRequest = {
      title: title || undefined,
      description,
    }

    const response = await createIdea(request)

    if (response.ok) {
      // 성공 시 아이디어 상세 페이지로 이동
      // Location 헤더에서 UUID 추출하여 리다이렉트
      console.log('아이디어 생성 성공 (AI 분석 중)')
    } else {
      setError(response.error?.message || '아이디어 생성에 실패했습니다')
    }

    setIsSubmitting(false)
  }

  return (
    <div>
      <h1>새 아이디어 분석</h1>
      <input
        type="text"
        placeholder="제목 (선택)"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <textarea
        placeholder="아이디어를 설명해주세요"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        required
      />
      <button onClick={handleSubmit} disabled={isSubmitting}>
        {isSubmitting ? 'AI 분석 중...' : 'AI 분석 시작'}
      </button>
      {error && <p className="text-red-500">{error}</p>}
    </div>
  )
}
```

## 6️⃣ 북마크 기능 통합

### ProjectCard에 북마크 버튼 추가

```tsx
// src/feature/archive/components/ProjectCard.tsx

import { useState } from 'react'
import { Bookmark, BookmarkCheck } from 'lucide-react'
import {
  createProjectBookmark,
  deleteProjectBookmark,
} from '@/feature/archive/api/projectApi'

export const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  const [isBookmarked, setIsBookmarked] = useState(false)
  const [isUpdating, setIsUpdating] = useState(false)

  const handleBookmark = async () => {
    setIsUpdating(true)

    try {
      if (isBookmarked) {
        const response = await deleteProjectBookmark(project.id)
        if (response.ok && response.data) {
          setIsBookmarked(response.data.isBookmarked)
        }
      } else {
        const response = await createProjectBookmark(project.id)
        if (response.ok && response.data) {
          setIsBookmarked(response.data.isBookmarked)
        }
      }
    } catch (error) {
      console.error('북마크 업데이트 실패:', error)
    } finally {
      setIsUpdating(false)
    }
  }

  return (
    <div className="project-card">
      <h3>{project.title}</h3>
      <p>{project.summary}</p>

      <button
        onClick={handleBookmark}
        disabled={isUpdating}
        className="bookmark-button"
      >
        {isBookmarked ? (
          <BookmarkCheck className="text-primary-500" />
        ) : (
          <Bookmark />
        )}
      </button>
    </div>
  )
}
```

## 7️⃣ 자동완성 검색

### 검색창에 자동완성 추가

```tsx
// src/feature/archive/components/SearchBar.tsx

import { useState, useEffect } from 'react'
import { getTagSuggest } from '@/feature/archive/api/tagApi'
import type { TagDocument } from '@/shared/api/types'

export const SearchBar: React.FC = () => {
  const [query, setQuery] = useState('')
  const [suggestions, setSuggestions] = useState<TagDocument[]>([])
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    if (query.trim().length < 2) {
      setSuggestions([])
      return
    }

    const fetchSuggestions = async () => {
      setIsLoading(true)

      const response = await getTagSuggest(query)

      if (response.ok && response.data) {
        setSuggestions(response.data)
      }

      setIsLoading(false)
    }

    // 디바운스
    const timer = setTimeout(fetchSuggestions, 300)

    return () => clearTimeout(timer)
  }, [query])

  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder="검색..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      {isLoading && <div>자동완성 로딩 중...</div>}

      {suggestions.length > 0 && (
        <ul className="suggestions">
          {suggestions.map((tag) => (
            <li key={tag.id} onClick={() => handleSelectTag(tag)}>
              {tag.name} ({tag.type}) - {tag.projectCount}개 프로젝트
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
```

## 8️⃣ 타입 매핑

### Mock 데이터 타입 → API 타입 변환

```tsx
// Mock 데이터 구조와 API 응답 구조가 다를 경우 변환 함수 작성

import type { ProjectItem } from '@/shared/api/types'
import type { Project as MockProject } from '../types/project'

/**
 * API 응답을 기존 Mock 데이터 형식으로 변환
 */
export function mapApiProjectToMock(apiProject: ProjectItem): MockProject {
  return {
    id: apiProject.id,
    title: apiProject.title,
    description: apiProject.summary,
    ordinalNum: apiProject.ordinalNum,
    track: apiProject.track,
    technologies: apiProject.tags
      .filter((tag) => tag.type === 'TECH')
      .map((tag) => ({
        id: tag.name.toLowerCase(),
        name: tag.name,
        category: 'tech',
      })),
    bookmarks: apiProject.bookmarks,
    // 추가 매핑 로직...
  }
}

// 사용 예시
const { data, isLoading } = useApi(getProjects)
const mappedProjects = data?.items.map(mapApiProjectToMock) || []
```

## 9️⃣ 마이그레이션 체크리스트

### API 연동 단계별 작업 목록

- [ ] **1단계: 인증 시스템**
  - [ ] 로그인/회원가입 페이지 구현
  - [ ] GitHub OAuth 연동
  - [ ] 토큰 재발급 로직
  - [ ] 로그아웃 처리

- [ ] **2단계: 프로젝트 목록**
  - [ ] useProjects 훅 API 연동
  - [ ] ArchivePage API 호출
  - [ ] 로딩/에러 UI 추가
  - [ ] 페이지네이션 구현

- [ ] **3단계: 검색 & 필터**
  - [ ] FilterPanel 태그 API 연동
  - [ ] 검색 API 연동
  - [ ] 자동완성 기능
  - [ ] 필터 카운트 업데이트

- [ ] **4단계: 프로젝트 상세**
  - [ ] 상세 페이지 API 연동
  - [ ] 북마크 기능 구현
  - [ ] 관련 프로젝트 표시

- [ ] **5단계: AI 기능**
  - [ ] 아이디어 생성 폼
  - [ ] AI 분석 결과 표시
  - [ ] 유사 프로젝트 표시

- [ ] **6단계: 최적화**
  - [ ] API 캐싱 (React Query)
  - [ ] 낙관적 업데이트
  - [ ] 재시도 로직
  - [ ] 에러 바운더리

## 🎯 다음 단계

1. **인증 보호 라우트**: 인증이 필요한 페이지에 리다이렉트 로직 추가
2. **에러 토스트**: 전역 토스트 알림 시스템 구현
3. **React Query 도입**: API 캐싱 및 상태 관리 개선
4. **Suspense 활용**: 로딩 상태를 선언적으로 처리
5. **낙관적 업데이트**: 북마크 등의 UX 개선
