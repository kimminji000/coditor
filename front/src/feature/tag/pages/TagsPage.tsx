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
          if (a.projectCount !== b.projectCount) return b.projectCount - a.projectCount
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
        {/* Results Count - ExplorePage와 동일한 스타일 */}
        <div className="flex items-center justify-between">
          <div className="text-sm font-medium text-white/80">
            {filteredTags.length} tags found
          </div>
          {filteredTags.length > 0 && (
            <div className="text-xs text-white/60">
              Showing {filteredTags.length} of {tagStats.total} tags
            </div>
          )}
        </div>

        {/* 필터 탭 + 정렬 셀렉트 */}
        <div className="flex items-center justify-between gap-4">
          <div className="bg-white/10 backdrop-blur-sm rounded-xl border border-white/20 p-2">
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
                  className={`px-6 py-3 rounded-lg text-sm font-medium transition-all duration-300 ${
                    activeCategory === tab.key
                      ? 'bg-gradient-to-r from-blue-500/20 to-indigo-500/20 backdrop-blur-sm border border-white/30 text-white'
                      : 'text-white/80 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
          <div className="ml-auto flex items-center gap-2">
            <label className="text-xs text-white/60">정렬:</label>
            <select
              value={sortOption}
              onChange={(e) => setSortOption(e.target.value as SortOption)}
              className="bg-white text-gray-900 text-sm rounded-md border border-white/20 px-3 py-2 hover:bg-white/90 transition"
            >
              <option value="projects_desc">프로젝트 수 순</option>
              <option value="name_asc">이름 순</option>
            </select>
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
                className="animate-fade-in-up block"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="relative bg-white/10 backdrop-blur-sm rounded-xl border border-white/20 shadow-lg p-6 hover:shadow-xl transition-all duration-300 hover:scale-[1.02]">
                  <div className="flex items-start justify-between mb-4">
                    <div className="text-3xl text-white/80">
                      <IconComponent />
                    </div>
                    <div className="flex items-center gap-2">
                      <span
                        className={`text-xs font-semibold px-2 py-1 rounded-full border ${
                          tag.category === 'domain'
                            ? 'bg-emerald-500/20 text-emerald-200 border-emerald-300/30'
                            : tag.category === 'tech'
                              ? 'bg-sky-500/20 text-sky-200 border-sky-300/30'
                              : 'bg-fuchsia-500/20 text-fuchsia-200 border-fuchsia-300/30'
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

                  <h3 className="text-lg font-semibold text-white mb-2">
                    {tag.name}
                  </h3>
                  <p className="text-sm text-white/70 mb-4">
                    {tag.description}
                  </p>

                  <div className="flex items-center justify-between">
                    <span className="text-sm text-white/60">
                      프로젝트 {tag.projectCount}개
                    </span>
                    <span className="text-sm text-white/80">자세히 보기 →</span>
                  </div>
                </div>
              </Link>
            )
          })}
        </section>

        {/* 결과 없음 - ExplorePage와 동일한 스타일 */}
        {filteredTags.length === 0 && (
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
