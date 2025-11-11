import React, { useMemo, useRef, useState } from 'react'

import { IdeaCard } from '@/feature/explore/components/IdeaCard'
import { SearchModal } from '@/feature/explore/components/SearchModal'
import { mockIdeas } from '@/feature/explore/mockData'
import type {
  ExploreFilterState,
  Tag,
  TrackFilter,
} from '@/feature/explore/types'
import { AppLayout } from '@/shared/layout/AppLayout'
import { ErrorBoundary } from '@/shared/layout/ErrorBoundary'

export const ExplorePage: React.FC = () => {
  const [isSearchModalOpen, setIsSearchModalOpen] = useState<boolean>(false)
  const [draggingHandle, setDraggingHandle] = useState<'start' | 'end' | null>(
    null,
  )
  const sliderRef = useRef<HTMLDivElement>(null)

  // 최근 기수 계산
  const maxCohort = useMemo(() => {
    const cohorts = mockIdeas.map((item) => {
      const match = item.cohort.match(/(\d+)기/)
      return match ? parseInt(match[1], 10) : 1
    })
    return Math.max(...cohorts, 1)
  }, [])

  const initialFilter = useMemo<ExploreFilterState>(
    () => ({
      query: '',
      selectedTags: [],
      trackFilter: 'all',
      cohortRange: {
        start: 1,
        end: maxCohort,
        mode: 'start',
      },
    }),
    [maxCohort],
  )

  const [filter, setFilter] = useState<ExploreFilterState>(initialFilter)

  const handleSearchClick = () => {
    setIsSearchModalOpen(true)
  }

  const handleSearchModalClose = () => {
    setIsSearchModalOpen(false)
  }

  const handleSearchApply = (tags: Tag[], query: string) => {
    setFilter((prev) => ({
      ...prev,
      selectedTags: tags,
      query,
    }))
  }

  const handleTagRemove = (tagId: string) => {
    setFilter((prev) => ({
      ...prev,
      selectedTags: prev.selectedTags.filter((tag) => tag.id !== tagId),
    }))
  }

  // 드래그 슬라이더 핸들러
  const handleMouseDown = (
    e: React.MouseEvent<HTMLDivElement>,
    handle: 'start' | 'end',
  ) => {
    e.preventDefault()
    setDraggingHandle(handle)
  }

  const handleMouseMove = React.useCallback(
    (e: MouseEvent) => {
      if (!draggingHandle || !sliderRef.current) return

      const rect = sliderRef.current.getBoundingClientRect()
      const x = e.clientX - rect.left
      const percentage = Math.max(0, Math.min(1, x / rect.width))
      const value = Math.round(1 + percentage * (maxCohort - 1))

      setFilter((prev) => {
        const newRange = { ...prev.cohortRange }
        if (draggingHandle === 'start') {
          newRange.start = Math.min(value, prev.cohortRange.end)
        } else {
          newRange.end = Math.max(value, prev.cohortRange.start)
        }
        return {
          ...prev,
          cohortRange: newRange,
        }
      })
    },
    [draggingHandle, maxCohort],
  )

  const handleMouseUp = React.useCallback(() => {
    setDraggingHandle(null)
  }, [])

  React.useEffect(() => {
    if (draggingHandle) {
      document.addEventListener('mousemove', handleMouseMove)
      document.addEventListener('mouseup', handleMouseUp)
      return () => {
        document.removeEventListener('mousemove', handleMouseMove)
        document.removeEventListener('mouseup', handleMouseUp)
      }
    }
  }, [draggingHandle, handleMouseMove, handleMouseUp])
  const tagsByCategory = filter.selectedTags.reduce(
    (acc, tag) => {
      const lowerCased = tag.name.toLowerCase()
      const categoryTags = acc[tag.category] ?? []

      acc[tag.category] = [...categoryTags, lowerCased]
      return acc
    },
    {
      domain: [] as string[],
      feature: [] as string[],
      tech: [] as string[],
    },
  )

  const filtered = (() => {
    let result = mockIdeas

    // 태그 기반 필터 (track)
    if (filter.trackFilter !== 'all') {
      result = result.filter((item) => item.track === filter.trackFilter)
    }

    // 기수 기반 필터 (cohort 범위)
    result = result.filter((item) => {
      const match = item.cohort.match(/(\d+)기/)
      if (!match) return false
      const cohortNum = parseInt(match[1], 10)
      return (
        cohortNum >= filter.cohortRange.start &&
        cohortNum <= filter.cohortRange.end
      )
    })

    // 태그 필터
    if (filter.selectedTags.length > 0) {
      result = result.filter((item) => {
        const domainTags = tagsByCategory.domain
        const techTags = tagsByCategory.tech
        const featureTags = tagsByCategory.feature

        const domainMatch =
          domainTags.length === 0 ||
          domainTags.some(
            (tagName) =>
              item.category.toLowerCase().includes(tagName) ||
              item.topics.some((topic) =>
                topic.toLowerCase().includes(tagName),
              ),
          )
        const techMatch =
          techTags.length === 0 ||
          techTags.some((tagName) =>
            item.tags.some((tag) => tag.toLowerCase().includes(tagName)),
          )
        const featureMatch =
          featureTags.length === 0 ||
          featureTags.some(
            (tagName) =>
              item.topics.some((topic) =>
                topic.toLowerCase().includes(tagName),
              ) || item.summary.toLowerCase().includes(tagName),
          )

        return domainMatch && techMatch && featureMatch
      })
    }

    // 검색어 필터
    const q = filter.query.trim().toLowerCase()
    if (q) {
      result = result.filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.summary.toLowerCase().includes(q) ||
          item.tags.some((t) => t.toLowerCase().includes(q)) ||
          item.topics.some((t) => t.toLowerCase().includes(q)),
      )
    }

    return result
  })()

  return (
    <AppLayout
      searchQuery={filter.query}
      selectedTags={filter.selectedTags}
      onSearchClick={handleSearchClick}
      onTagRemove={handleTagRemove}
      showSearch
    >
      <ErrorBoundary>
        <div className="space-y-8">
          {/* Results Count - Modern Display */}
          <div className="flex items-center justify-between">
            <div className="text-sm font-semibold text-gray-700 dark:text-text-dark-secondary">
              {filtered.length} projects found
            </div>
            {filtered.length > 0 && (
              <div className="text-xs font-medium text-gray-500 dark:text-text-dark-tertiary">
                Showing {filtered.length} of {mockIdeas.length} projects
              </div>
            )}
          </div>

          {/* 정렬 섹션 */}
          <div className="flex items-center justify-between gap-4">
            {/* 태그 기반 정렬 - 좌측 */}
            <div className="bg-white dark:bg-background-dark-card rounded-xl border border-gray-200 dark:border-border-dark p-2">
              <div className="flex gap-2">
                {[
                  { key: 'all', label: '전체' },
                  { key: '공통', label: '공통' },
                  { key: '특화', label: '특화' },
                  { key: '자율', label: '자율' },
                ].map((tab) => (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() =>
                      setFilter((prev) => ({
                        ...prev,
                        trackFilter: tab.key as TrackFilter,
                      }))
                    }
                    className={`px-6 py-3 rounded-lg text-sm font-semibold transition-all duration-300 ${
                      filter.trackFilter === tab.key
                        ? 'bg-gradient-to-r from-primary-500/15 to-secondary-300/20 text-primary-700 dark:text-primary-300 border border-primary-500/40'
                        : 'text-gray-700 dark:text-text-dark-secondary hover:bg-secondary-200/30 dark:hover:bg-background-dark-elevated hover:text-primary-600 dark:hover:text-secondary-300'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {/* 기수 기반 정렬 - 우측 */}
            <div className="ml-auto flex items-center gap-4">
              <div className="flex flex-col gap-2 min-w-[300px]">
                <div className="relative h-8" ref={sliderRef}>
                  {/* 슬라이더 트랙 */}
                  <div className="absolute top-1/2 left-0 right-0 h-2 bg-gray-200 dark:bg-background-dark-elevated rounded-full -translate-y-1/2" />
                  
                  {/* 선택된 범위 표시 */}
                  <div
                    className="absolute top-1/2 h-2 bg-gradient-to-r from-primary-500/30 to-secondary-300/30 dark:from-primary-500/40 dark:to-secondary-300/40 rounded-full -translate-y-1/2 transition-all duration-200"
                    style={{
                      left: `${
                        maxCohort > 1
                          ? ((filter.cohortRange.start - 1) / (maxCohort - 1)) *
                            100
                          : 0
                      }%`,
                      width: `${
                        maxCohort > 1
                          ? ((filter.cohortRange.end -
                              filter.cohortRange.start) /
                              (maxCohort - 1)) *
                            100
                          : 100
                      }%`,
                    }}
                  />

                  {/* 시작 핸들 */}
                  <div
                    className="absolute top-1/2 w-6 h-6 bg-white dark:bg-background-dark-card border-2 border-primary-500 dark:border-primary-400 rounded-full cursor-grab active:cursor-grabbing shadow-md hover:shadow-lg transition-all duration-200 hover:scale-110 -translate-y-1/2 -translate-x-1/2 z-10"
                    style={{
                      left: `${
                        maxCohort > 1
                          ? ((filter.cohortRange.start - 1) / (maxCohort - 1)) *
                            100
                          : 0
                      }%`,
                    }}
                    onMouseDown={(e) => handleMouseDown(e, 'start')}
                  >
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-primary-500 dark:bg-primary-400 rounded-full" />
                  </div>

                  {/* 끝 핸들 */}
                  <div
                    className="absolute top-1/2 w-6 h-6 bg-white dark:bg-background-dark-card border-2 border-primary-500 dark:border-primary-400 rounded-full cursor-grab active:cursor-grabbing shadow-md hover:shadow-lg transition-all duration-200 hover:scale-110 -translate-y-1/2 -translate-x-1/2 z-10"
                    style={{
                      left: `${
                        maxCohort > 1
                          ? ((filter.cohortRange.end - 1) / (maxCohort - 1)) *
                            100
                          : 100
                      }%`,
                    }}
                    onMouseDown={(e) => handleMouseDown(e, 'end')}
                  >
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-primary-500 dark:bg-primary-400 rounded-full" />
                  </div>
                </div>

                {/* 기수 범위 표시 */}
                <div className="flex items-center justify-between text-xs text-gray-600 dark:text-text-dark-tertiary">
                  <span>{filter.cohortRange.start}기</span>
                  <span>{filter.cohortRange.end}기</span>
                </div>
              </div>
            </div>
          </div>

          {/* Project Grid - Responsive with Modern Spacing */}
          <section className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filtered.map((item, index) => (
              <div
                key={item.id}
                className="animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <IdeaCard item={item} />
              </div>
            ))}
          </section>

          {/* 결과 없음 - Modern Empty State */}
          {filtered.length === 0 && (
            <div className="flex flex-col items-center justify-center py-24 text-center">
              <div className="mb-8">
                <div className="w-24 h-24 bg-purple-100 dark:from-primary-600/30 dark:to-secondary-400/35 rounded-full flex items-center justify-center border border-purple-200 mb-6">
                  <svg
                    className="w-12 h-12 text-purple-600 dark:text-primary-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                    />
                  </svg>
                </div>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-text-dark-primary mb-3">
                검색 결과가 없습니다
              </h3>
              <p className="text-gray-600 dark:text-text-dark-secondary mb-8 max-w-md leading-relaxed">
                다른 검색어나 태그를 시도해보세요. 더 넓은 범위로 검색하면
                원하는 프로젝트를 찾을 수 있습니다.
              </p>
              <div className="flex gap-4">
                <button
                  type="button"
                  onClick={() =>
                    setFilter({
                      query: '',
                      selectedTags: [],
                      trackFilter: 'all',
                      cohortRange: {
                        start: 1,
                        end: maxCohort,
                        mode: 'start',
                      },
                    })
                  }
                  className="rounded-xl bg-purple-600 hover:bg-purple-700 px-8 py-3 text-sm font-semibold text-white transition-all duration-300 hover:scale-105 shadow-lg"
                >
                  필터 초기화
                </button>
                <button
                  type="button"
                  onClick={handleSearchClick}
                  className="rounded-xl bg-white border border-gray-300 hover:bg-gray-50 px-8 py-3 text-sm font-semibold text-gray-700 dark:text-text-dark-primary transition-all duration-300 hover:scale-105"
                >
                  다시 검색
                </button>
              </div>
            </div>
          )}
        </div>
      </ErrorBoundary>

      {/* 검색 모달 */}
      <SearchModal
        isOpen={isSearchModalOpen}
        onClose={handleSearchModalClose}
        selectedTags={filter.selectedTags}
        searchQuery={filter.query}
        onApply={handleSearchApply}
      />
    </AppLayout>
  )
}
