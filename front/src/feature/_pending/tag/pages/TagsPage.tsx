import React, { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'

import { SearchModal } from '@/feature/explore/components/SearchModal'
import type { Tag } from '@/feature/explore/types'
import {
  getTagStats,
  searchTags,
  type TagCategory,
} from '@/feature/tag/data/tagData'
import { AppLayout } from '@/shared/layout/AppLayout'
import { getTagIcon } from '@/shared/utils/iconMapping'

type SortOption = 'projects_desc' | 'name_asc'

export const TagsPage: React.FC = () => {
  const [isSearchModalOpen, setIsSearchModalOpen] = useState<boolean>(false)
  const [searchQuery, setSearchQuery] = useState<string>('')
  const [selectedTags, setSelectedTags] = useState<Tag[]>([])
  const [activeCategory, setActiveCategory] = useState<TagCategory | 'all'>(
    'all',
  )
  const [sortOption, setSortOption] = useState<SortOption>('projects_desc')
  // 관심/좋아요 관련 로직 제거

  // 검색/필터 핸들러 및 필터링 결과
  const handleSearchClick = () => {
    setIsSearchModalOpen(true)
  }

  const handleSearchModalClose = () => {
    setIsSearchModalOpen(false)
  }

  const handleSearchApply = (tags: Tag[], query: string) => {
    setSelectedTags(tags)
    setSearchQuery(query)
  }

  const handleTagRemove = (tagId: string) => {
    setSelectedTags((prev) => prev.filter((tag) => tag.id !== tagId))
  }

  const selectedCategory = activeCategory === 'all' ? undefined : activeCategory
  const filteredTags = searchTags(searchQuery, selectedCategory)

  const sortedTags = useMemo(() => {
    const arr = [...filteredTags]
    switch (sortOption) {
      case 'projects_desc':
        return arr.sort((a, b) => {
          if (a.projectCount !== b.projectCount)
            return b.projectCount - a.projectCount
          return a.name.localeCompare(b.name, 'ko')
        })
      case 'name_asc':
        return arr.sort((a, b) => a.name.localeCompare(b.name, 'ko'))
      default:
        return arr
    }
  }, [filteredTags, sortOption])

  // 태그 통계
  const tagStats = getTagStats()

  return (
    <AppLayout
      searchQuery={searchQuery}
      selectedTags={selectedTags}
      onSearchClick={handleSearchClick}
      onTagRemove={handleTagRemove}
      showSearch
    >
      <div className="space-y-8">
        {/* Results Count */}
        <div className="flex items-center justify-between">
          <div className="text-sm font-semibold text-gray-700 dark:text-text-dark-secondary">
            {filteredTags.length} tags found
          </div>
          {filteredTags.length > 0 && (
            <div className="text-xs font-medium text-gray-500 dark:text-text-dark-tertiary">
              Showing {filteredTags.length} of {tagStats.total} tags
            </div>
          )}
        </div>

        {/* 필터 탭 + 정렬 셀렉트 */}
        <div className="flex items-center justify-between gap-4">
          <div className="bg-white dark:bg-background-dark-card rounded-xl border border-gray-200 dark:border-border-dark p-2">
            <div className="flex gap-2">
              {[
                { key: 'all', label: '전체' },
                { key: 'domain', label: '도메인' },
                { key: 'tech', label: '기술스택' },
                { key: 'feature', label: '기능' },
              ].map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setActiveCategory(tab.key as TagCategory)}
                  className={`px-6 py-3 rounded-lg text-sm font-semibold transition-all duration-300 ${
                    activeCategory === tab.key
                      ? 'bg-gradient-to-r from-primary-500/15 to-secondary-300/20 text-primary-700 dark:text-primary-300 border border-primary-500/40'
                      : 'text-gray-700 dark:text-text-dark-secondary hover:bg-secondary-200/30 dark:hover:bg-background-dark-elevated hover:text-primary-600 dark:hover:text-secondary-300'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="bg-white dark:bg-background-dark-card rounded-full border border-gray-200 dark:border-border-dark p-1 shadow-sm">
              <div className="flex gap-1">
                <button
                  type="button"
                  onClick={() => setSortOption('projects_desc')}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all duration-300 ${
                    sortOption === 'projects_desc'
                      ? 'bg-gradient-to-r from-primary-500 to-primary-600 text-white shadow-md'
                      : 'text-gray-700 dark:text-text-dark-secondary hover:bg-gray-50 dark:hover:bg-background-dark-elevated'
                  }`}
                >
                  프로젝트 순
                </button>
                <button
                  type="button"
                  onClick={() => setSortOption('name_asc')}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all duration-300 ${
                    sortOption === 'name_asc'
                      ? 'bg-gradient-to-r from-primary-500 to-primary-600 text-white shadow-md'
                      : 'text-gray-700 dark:text-text-dark-secondary hover:bg-gray-50 dark:hover:bg-background-dark-elevated'
                  }`}
                >
                  이름 순
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* 태그 그리드 - ExplorePage와 동일한 스타일 */}
        <section className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {sortedTags.map((tag, index) => {
            const IconComponent = getTagIcon(tag.name, tag.category)
            return (
              <Link
                key={tag.id}
                to={`/tags/${tag.id}`}
                className="animate-fade-in-up block group"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="relative bg-white dark:bg-background-dark-card rounded-xl border border-gray-200 dark:border-border-dark shadow-md p-6 hover:shadow-xl transition-all duration-300 hover:scale-[1.02] overflow-hidden">
                  {/* 카테고리별 은은한 배경 액센트 */}
                  <div className="absolute top-0 right-0 w-40 h-40 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <div
                      className={`w-full h-full rounded-full blur-3xl ${
                        tag.category === 'domain'
                          ? 'bg-accent-200/40 dark:bg-accent-800/20'
                          : tag.category === 'tech'
                            ? 'bg-primary-200/40 dark:bg-primary-800/20'
                            : 'bg-yellow-200/40 dark:bg-yellow-800/20'
                      }`}
                    ></div>
                  </div>

                  <div className="relative z-10">
                    <div className="flex items-start justify-between mb-4">
                      {/* 아이콘 */}
                      <div className="text-3xl text-gray-600 dark:text-text-dark-secondary">
                        <IconComponent />
                      </div>
                      <div className="flex items-center gap-2">
                        <span
                          className={`text-xs font-semibold px-3 py-1.5 rounded-full border ${
                            tag.category === 'domain'
                              ? 'bg-accent-100 dark:bg-accent-900/30 text-accent-800 dark:text-accent-300 border-accent-200 dark:border-accent-700'
                              : tag.category === 'tech'
                                ? 'bg-primary-100 dark:bg-primary-900/30 text-primary-800 dark:text-primary-300 border-primary-200 dark:border-primary-700'
                                : 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-300 border-yellow-200 dark:border-yellow-700'
                          }`}
                        >
                          {tag.category === 'domain'
                            ? '도메인'
                            : tag.category === 'tech'
                              ? '기술스택'
                              : '기능'}
                        </span>
                      </div>
                    </div>

                    <h3 className="text-lg font-bold text-gray-900 dark:text-text-dark-primary mb-2 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                      {tag.name}
                    </h3>
                    <p className="text-sm text-gray-700 dark:text-text-dark-secondary mb-4 font-medium">
                      {tag.description}
                    </p>

                    <div className="flex items-center justify-between">
                      <span className="text-sm font-bold text-gray-800 dark:text-text-dark-tertiary">
                        프로젝트 {tag.projectCount}개
                      </span>
                      <span className="text-sm font-bold text-gray-600 dark:text-text-dark-secondary">
                        자세히 보기 →
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            )
          })}
        </section>

        {/* 결과 없음 */}
        {filteredTags.length === 0 && (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <div className="mb-8">
              <div className="w-24 h-24 bg-gradient-to-r from-primary-500/20 to-secondary-300/25 dark:from-primary-600/30 dark:to-secondary-400/35 rounded-full flex items-center justify-center glass-card mb-6">
                <svg
                  className="w-12 h-12 text-primary-500 dark:text-primary-400"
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
              다른 검색어나 필터를 시도해보세요. 더 넓은 범위로 검색하면 원하는
              태그를 찾을 수 있습니다.
            </p>
            <div className="flex gap-4">
              <button
                type="button"
                onClick={() => {
                  setActiveCategory('all')
                  setSearchQuery('')
                }}
                className="rounded-xl bg-gradient-to-r from-primary-500 to-primary-600 px-8 py-3 text-sm font-semibold text-white transition-all duration-300 hover:from-primary-600 hover:to-primary-700 hover:scale-105 shadow-lg hover:shadow-glow-primary"
              >
                필터 초기화
              </button>
              <button
                type="button"
                onClick={handleSearchClick}
                className="rounded-xl glass-frosted px-8 py-3 text-sm font-semibold text-gray-700 dark:text-text-dark-primary transition-all duration-300 hover:bg-secondary-200/50 dark:hover:bg-background-dark-elevated hover:scale-105"
              >
                다시 검색
              </button>
            </div>
          </div>
        )}
      </div>

      {/* 검색 모달 */}
      <SearchModal
        isOpen={isSearchModalOpen}
        onClose={handleSearchModalClose}
        selectedTags={selectedTags}
        searchQuery={searchQuery}
        onApply={handleSearchApply}
      />
    </AppLayout>
  )
}
