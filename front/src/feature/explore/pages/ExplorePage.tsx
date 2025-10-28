import React, { useState, useMemo } from 'react'

import { AppLayout } from '@/shared/layout/AppLayout'
import { ErrorBoundary } from '@/shared/layout/ErrorBoundary'
import { IdeaCard } from '@/feature/explore/components/IdeaCard'
import { SearchModal } from '@/feature/explore/components/SearchModal'
import { mockIdeas } from '@/feature/explore/mockData'
import type { ExploreFilterState, Tag } from '@/feature/explore/types'

const ExplorePageComponent: React.FC = () => {
  const [isSearchModalOpen, setIsSearchModalOpen] = useState<boolean>(false)
  const [filter, setFilter] = useState<ExploreFilterState>({
    query: '',
    selectedTags: [],
  })

  const handleSearchClick = () => {
    setIsSearchModalOpen(true)
  }

  const handleSearchModalClose = () => {
    setIsSearchModalOpen(false)
  }

  const handleSearchApply = (tags: Tag[], query: string) => {
    setFilter({
      selectedTags: tags,
      query,
    })
  }

  const handleTagRemove = (tagId: string) => {
    setFilter((prev) => ({
      ...prev,
      selectedTags: prev.selectedTags.filter((tag) => tag.id !== tagId),
    }))
  }

  // 필터링 로직: 태그와 검색어를 모두 고려
  const filtered = useMemo(() => {
    let result = mockIdeas

    // 1. 선택된 태그로 필터링
    if (filter.selectedTags.length > 0) {
      result = result.filter((item) => {
        // 각 카테고리별로 OR 조건, 카테고리 간에는 AND 조건
        const tagsByCategory = filter.selectedTags.reduce(
          (acc, tag) => {
            if (!acc[tag.category]) {
              acc[tag.category] = []
            }
            acc[tag.category].push(tag.name.toLowerCase())
            return acc
          },
          {} as Record<string, string[]>,
        )

        // 도메인 태그 확인 (category 또는 topics와 매칭)
        const domainTags = tagsByCategory.domain || []
        const domainMatch =
          domainTags.length === 0 ||
          domainTags.some(
            (tagName) =>
              item.category.toLowerCase().includes(tagName) ||
              item.topics.some((topic) =>
                topic.toLowerCase().includes(tagName),
              ),
          )

        // 기술스택 태그 확인 (tags와 매칭)
        const techTags = tagsByCategory.tech || []
        const techMatch =
          techTags.length === 0 ||
          techTags.some((tagName) =>
            item.tags.some((tag) => tag.toLowerCase().includes(tagName)),
          )

        // 기능 태그 확인 (topics 또는 summary와 매칭)
        const featureTags = tagsByCategory.feature || []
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

    // 2. 검색어로 필터링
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
  }, [filter.selectedTags, filter.query])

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
          {/* Results Count - Subtle Display */}
          <div className="text-xs text-gray-500">
            {filtered.length} projects found
          </div>

          {/* Project Grid - 3 Columns on Desktop */}
          <section className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {filtered.map((item) => (
              <IdeaCard key={item.id} item={item} />
            ))}
          </section>

          {/* 결과 없음 */}
          {filtered.length === 0 && (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <p className="text-lg font-medium text-gray-900">
                검색 결과가 없습니다
              </p>
              <p className="mt-2 text-sm text-gray-500">
                다른 검색어나 태그를 시도해보세요
              </p>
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

export const ExplorePage = React.memo(ExplorePageComponent)
