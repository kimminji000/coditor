import React, { useMemo, useState, useCallback } from 'react'
import { AppLayout } from '@/components/layout/AppLayout'
import { ErrorBoundary } from '@/components/layout/ErrorBoundary'
import { IdeaCard } from '@/feature/explore/components/IdeaCard'
import type { ExploreFilterState } from '@/feature/explore/types'
import { mockIdeas } from '@/feature/explore/types'

const ExplorePageComponent: React.FC = () => {
  const [filter, setFilter] = useState<ExploreFilterState>({ query: '' })

  const onChangeQuery = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const value = e.target.value
      setFilter((prev) => ({ ...prev, query: value }))
    },
    [],
  )

  const filtered = useMemo(() => {
    const q = filter.query.trim().toLowerCase()
    if (!q) return mockIdeas
    return mockIdeas.filter(
      (i) =>
        i.title.toLowerCase().includes(q) ||
        i.summary.toLowerCase().includes(q) ||
        i.tags.some((t) => t.toLowerCase().includes(q)) ||
        i.topics.some((t) => t.toLowerCase().includes(q)),
    )
  }, [filter.query])

  return (
    <AppLayout>
      <ErrorBoundary>
        <div className="space-y-6">
          {/* 헤더 섹션 */}
          <section className="bg-gradient-to-b from-primary-50 to-primary-100 rounded-2xl p-6 md:p-8 border border-primary-200">
            <h1 className="text-2xl md:text-3xl font-bold text-primary-700">
              아이디어 탐색
            </h1>
            <p className="text-gray-600 mt-2">
              다른 교육생들의 프로젝트 아이디어를 탐색하고 영감을 얻어보세요
            </p>

            <div className="mt-5">
              <label htmlFor="search" className="sr-only">
                검색
              </label>
              <div className="flex items-center gap-2">
                <input
                  id="search"
                  type="search"
                  value={filter.query}
                  onChange={onChangeQuery}
                  placeholder="프로젝트 제목, 설명, 태그로 검색..."
                  className="h-12 w-full rounded-xl border border-gray-200 px-4 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-400"
                  aria-label="아이디어 검색"
                />
              </div>
            </div>
          </section>

          {/* 카운트 */}
          <div className="text-sm text-gray-500">
            {filtered.length}개의 프로젝트
          </div>

          {/* 카드 그리드 */}
          <section className="grid gap-4 md:gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item) => (
              <IdeaCard key={item.id} item={item} />
            ))}
          </section>
        </div>
      </ErrorBoundary>
    </AppLayout>
  )
}

export const ExplorePage = React.memo(ExplorePageComponent)
