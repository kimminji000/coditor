import React from 'react'

import { TopMarquee } from '@/shared/TopMarquee'
import { TopNav } from '@/shared/layout/TopNav'
import type { Tag } from '@/feature/explore/types'

interface AppLayoutProps {
  children: React.ReactNode
  searchQuery?: string
  selectedTags?: Tag[]
  onSearchClick?: () => void
  onTagRemove?: (tagId: string) => void
  showSearch?: boolean
}

const marqueeItems: readonly string[] = [
  'React',
  'TypeScript',
  'Next.js',
  'TailwindCSS',
  'Node.js',
  'Python',
  'Django',
  'FastAPI',
  'PostgreSQL',
  'MongoDB',
  'Docker',
  'Kubernetes',
  'AWS',
  'GCP',
  'Firebase',
  'GraphQL',
  'REST API',
  'WebSocket',
  'Redis',
  'Nginx',
]

export const AppLayout: React.FC<AppLayoutProps> = ({
  children,
  searchQuery,
  selectedTags,
  onSearchClick,
  onTagRemove,
  showSearch = false,
}) => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Marquee - 모든 페이지에서 기본 적용 */}
      <TopMarquee items={marqueeItems} speedMs={40000} fullBleed />

      {/* Top Navigation Bar */}
      <TopNav
        searchQuery={searchQuery}
        selectedTags={selectedTags}
        onSearchClick={onSearchClick}
        onTagRemove={onTagRemove}
        showSearch={showSearch}
      />

      {/* Main Content - 좌우 여백 증가 */}
      <main className="mx-auto max-w-7xl px-12 py-8">{children}</main>
    </div>
  )
}
