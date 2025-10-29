import React, { useState } from 'react'

import { IdeaCard } from '@/feature/explore/components/IdeaCard'
import { SearchModal } from '@/feature/explore/components/SearchModal'
import { mockIdeas } from '@/feature/explore/mockData'
import type { ExploreFilterState, Tag } from '@/feature/explore/types'
import { AppLayout } from '@/shared/layout/AppLayout'
import { ErrorBoundary } from '@/shared/layout/ErrorBoundary'

export const ExplorePage: React.FC = () => {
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
            <div className="text-sm font-medium text-white/80">
              {filtered.length} projects found
            </div>
            {filtered.length > 0 && (
              <div className="text-xs text-white/60">
                Showing {filtered.length} of {mockIdeas.length} projects
              </div>
            )}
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
                <div className="w-24 h-24 bg-gradient-to-r from-blue-500/20 to-indigo-500/20 rounded-full flex items-center justify-center backdrop-blur-sm border border-white/20 mb-6">
                  <svg
                    className="w-12 h-12 text-white/60"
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
              <h3 className="text-2xl font-bold text-white mb-3">
                검색 결과가 없습니다
              </h3>
              <p className="text-white/70 mb-8 max-w-md leading-relaxed">
                다른 검색어나 태그를 시도해보세요. 더 넓은 범위로 검색하면
                원하는 프로젝트를 찾을 수 있습니다.
              </p>
              <div className="flex gap-4">
                <button
                  type="button"
                  onClick={() => setFilter({ query: '', selectedTags: [] })}
                  className="rounded-xl bg-gradient-to-r from-blue-500 to-indigo-500 px-8 py-3 text-sm font-medium text-white transition-all duration-300 hover:from-blue-600 hover:to-indigo-600 hover:scale-105 shadow-lg hover:shadow-blue-500/25"
                >
                  필터 초기화
                </button>
                <button
                  type="button"
                  onClick={handleSearchClick}
                  className="rounded-xl bg-white/10 backdrop-blur-sm border border-white/30 px-8 py-3 text-sm font-medium text-white transition-all duration-300 hover:bg-white/20 hover:scale-105"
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
