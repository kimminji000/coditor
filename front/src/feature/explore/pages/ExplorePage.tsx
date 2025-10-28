import React, { useState } from 'react'
import { ErrorBoundary } from '@/shared/layout/ErrorBoundary'
import { AppLayout } from '@/shared/layout/AppLayout'
import { IdeaCard } from '@/feature/explore/components/IdeaCard'
import { mockIdeas } from '@/feature/explore/mockData'
import type { ExploreFilterState } from '@/feature/explore/types'

export const ExplorePage: React.FC = () => {
  const [filter, setFilter] = useState<ExploreFilterState>({ query: '' })

  const handleSearchChange = (query: string) => {
    setFilter((prev) => ({ ...prev, query }))
  }

  const q = filter.query.trim().toLowerCase()
  const filtered = !q
    ? mockIdeas
    : mockIdeas.filter(
        (i) =>
          i.title.toLowerCase().includes(q) ||
          i.summary.toLowerCase().includes(q) ||
          i.tags.some((t) => t.toLowerCase().includes(q)) ||
          i.topics.some((t) => t.toLowerCase().includes(q)),
      )

  return (
    <AppLayout
      searchQuery={filter.query}
      onSearchChange={handleSearchChange}
      showSearch
    >
      <ErrorBoundary>
        <div className="space-y-8">
          {/* Results Count - Subtle Display */}
          <div className="text-xs text-gray-500">
            {filtered.length} projects found
          </div>

          {/* Project Grid - 3 Columns on Desktop */}
          <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {filtered.map((item) => (
              <IdeaCard key={item.id} item={item} />
            ))}
          </section>
        </div>
      </ErrorBoundary>
    </AppLayout>
  )
}
