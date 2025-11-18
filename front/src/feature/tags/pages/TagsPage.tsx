import React, { useEffect, useRef, useState } from 'react'
import { MdSearch, MdLocalOffer, MdFilterList } from 'react-icons/md'
import { useNavigate } from 'react-router-dom'

import { TagCard } from '../components/TagCard'
import type { Tag, TagCategory } from '../types'

import { getTags } from '@/feature/tags/api'
import type { TagType } from '@/shared/api/types'
import type { TagListCounts } from '@/shared/api/types/tag'

/**
 * Tags page component
 * Shows category filters on the left and all tags in a grid on the right
 * Implements infinite scroll for tag loading
 * Layout wrapper (flex container) is provided by ChatLayout
 * 2025-11-11: Updated with infinite scroll and project count display
 */
export const TagsPage: React.FC = () => {
  const navigate = useNavigate()
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<TagCategory | 'all'>(
    'all',
  )
  const [allTags, setAllTags] = useState<Tag[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isLoadingMore, setIsLoadingMore] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [hasNext, setHasNext] = useState(false)
  const [lastId, setLastId] = useState<number | undefined>(undefined)
  const [counts, setCounts] = useState<TagListCounts | null>(null)
  const loadMoreRef = useRef<HTMLDivElement>(null)

  // 초기 데이터 로드 및 카테고리 변경 시
  useEffect(() => {
    const fetchTags = async () => {
      try {
        setIsLoading(true)
        setError(null)
        setAllTags([])
        setLastId(undefined)

        // selectedCategory에 따라 TagType 설정
        let tagType: TagType | undefined
        if (selectedCategory === 'tech') tagType = 'TECH'
        else if (selectedCategory === 'domain') tagType = 'DOMAIN'
        else if (selectedCategory === 'feature') tagType = 'FEATURE'

        const response = await getTags({
          tagType,
          page: 0,
          size: 20, // 초기 로드 시 20개
        })

        if (response.ok && response.data) {
          // API 응답을 Tag 타입으로 매핑
          const mappedTags: Tag[] = response.data.content.map((tag) => ({
            id: tag.tagUuid,
            name: tag.tagName,
            category: tag.tagType.toLowerCase() as TagCategory,
            projectCount: tag.projectCount,
            description: `${tag.projectCount}개의 프로젝트에서 사용됨`,
            isPopular: tag.projectCount >= 5,
          }))

          setAllTags(mappedTags)
          setHasNext(response.data.hasNext)
          setLastId(response.data.lastId)
          setCounts(response.data.counts)
        } else {
          setError(response.error?.message || '태그 목록을 불러올 수 없습니다')
        }
      } catch (err) {
        console.error('[API] 태그 조회 에러:', err)
        setError('네트워크 오류가 발생했습니다')
      } finally {
        setIsLoading(false)
      }
    }

    fetchTags()
  }, [selectedCategory])

  // 무한 스크롤 - 추가 데이터 로드

  useEffect(() => {
    if (!loadMoreRef.current || !hasNext || isLoading || isLoadingMore) {
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasNext && !isLoadingMore) {
          loadMoreTags()
        }
      },
      { threshold: 0.1 },
    )

    observer.observe(loadMoreRef.current)
    return () => observer.disconnect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hasNext, isLoadingMore, isLoading]) // loadMoreTags is stable, no need to include

  const loadMoreTags = async () => {
    if (!hasNext || isLoadingMore || lastId === undefined) return

    try {
      setIsLoadingMore(true)

      let tagType: TagType | undefined
      if (selectedCategory === 'tech') tagType = 'TECH'
      else if (selectedCategory === 'domain') tagType = 'DOMAIN'
      else if (selectedCategory === 'feature') tagType = 'FEATURE'

      const response = await getTags({
        tagType,
        size: 20,
        lastId,
      })

      if (response.ok && response.data) {
        const mappedTags: Tag[] = response.data.content.map((tag) => ({
          id: tag.tagUuid,
          name: tag.tagName,
          category: tag.tagType.toLowerCase() as TagCategory,
          projectCount: tag.projectCount,
          description: `${tag.projectCount}개의 프로젝트에서 사용됨`,
          isPopular: tag.projectCount >= 5,
        }))

        setAllTags((prev) => [...prev, ...mappedTags])
        setHasNext(response.data.hasNext)
        setLastId(response.data.lastId)
      } else {
        console.error('[API] 추가 태그 로드 실패:', response.error?.message)
      }
    } catch (err) {
      console.error('[API] 추가 태그 로드 에러:', err)
    } finally {
      setIsLoadingMore(false)
    }
  }

  const filteredTags = allTags.filter((tag) => {
    // Search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase()
      return (
        tag.name.toLowerCase().includes(query) ||
        tag.description.toLowerCase().includes(query)
      )
    }

    return true
  })

  const handleToggleTag = (tagId: string) => {
    // 태그 상세 페이지로 네비게이션
    navigate(`/tags/${tagId}`)
  }

  // 카테고리별 카운트 (API counts 활용)
  const categoryOptions: {
    id: TagCategory | 'all'
    label: string
    count: number
  }[] = [
    {
      id: 'all',
      label: 'All Tags',
      count: counts?.total ?? 0,
    },
    {
      id: 'tech',
      label: 'Technology',
      count: counts?.byType.TECH ?? 0,
    },
    {
      id: 'domain',
      label: 'Domain',
      count: counts?.byType.DOMAIN ?? 0,
    },
    {
      id: 'feature',
      label: 'Feature',
      count: counts?.byType.FEATURE ?? 0,
    },
  ]

  return (
    <div className="flex-1 flex overflow-hidden">
      {/* Left Sidebar - Category Filters */}
      <aside className="w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 flex flex-col">
        <div className="p-4 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center gap-2 text-gray-900 dark:text-gray-100">
            <MdFilterList className="w-5 h-5" />
            <h2 className="text-lg font-semibold">Categories</h2>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-3">
          <div className="space-y-1">
            {categoryOptions.map((option) => (
              <button
                key={option.id}
                onClick={() => setSelectedCategory(option.id)}
                className={`
                  w-full flex items-center justify-between p-3 rounded-lg
                  transition-colors text-left
                  ${
                    selectedCategory === option.id
                      ? 'bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300'
                      : 'hover:bg-gray-100 dark:hover:bg-gray-750 text-gray-700 dark:text-gray-300'
                  }
                `}
              >
                <span className="text-sm font-medium">{option.label}</span>
                <span className="text-xs px-2 py-0.5 bg-gray-200 dark:bg-gray-700 rounded">
                  {option.count}
                </span>
              </button>
            ))}
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="flex items-center justify-between px-6 py-4 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center gap-3">
            <MdLocalOffer className="w-6 h-6 text-gray-600 dark:text-gray-400" />
            <div>
              <h1 className="text-xl font-bold text-gray-900 dark:text-gray-100">
                Tags
              </h1>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Browse and filter project tags
              </p>
            </div>
          </div>

          {/* Search Input */}
          <div className="relative w-96">
            <MdSearch className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search tags..."
              className="w-full pl-10 pr-4 py-2 bg-gray-100 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg text-sm text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </header>

        {/* Tags Grid */}
        <div className="flex-1 overflow-y-auto p-6">
          {/* 로딩 중 */}
          {isLoading && (
            <div className="text-center py-16">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
              <p className="text-gray-600 dark:text-gray-400 mt-4">
                태그 목록을 불러오는 중...
              </p>
            </div>
          )}

          {/* 에러 발생 */}
          {error && !isLoading && (
            <div className="text-center py-16">
              <div className="text-6xl mb-4">⚠️</div>
              <p className="text-red-500 text-lg">{error}</p>
              <button
                onClick={() => window.location.reload()}
                className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                다시 시도
              </button>
            </div>
          )}

          {/* 태그 그리드 */}
          {!isLoading && !error && (
            <>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {filteredTags.map((tag) => (
                  <div key={tag.id} onClick={() => handleToggleTag(tag.id)}>
                    <TagCard tag={tag} onToggle={handleToggleTag} />
                  </div>
                ))}
              </div>

              {/* 무한 스크롤 로딩 표시 */}
              {hasNext && (
                <div
                  ref={loadMoreRef}
                  className="mt-8 flex justify-center items-center py-6"
                >
                  {isLoadingMore ? (
                    <div className="flex items-center gap-2">
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-blue-600"></div>
                      <p className="text-gray-600 dark:text-gray-400 text-sm">
                        더 많은 태그를 로드 중...
                      </p>
                    </div>
                  ) : (
                    <p className="text-gray-400 dark:text-gray-500 text-sm">
                      스크롤하여 더 보기
                    </p>
                  )}
                </div>
              )}

              {filteredTags.length === 0 && (
                <div className="text-center py-16">
                  <p className="text-gray-500 dark:text-gray-400 text-lg">
                    No tags found
                  </p>
                  <p className="text-gray-400 dark:text-gray-500 text-sm mt-2">
                    Try adjusting your search or filter
                  </p>
                </div>
              )}
            </>
          )}
        </div>
      </main>
    </div>
  )
}
