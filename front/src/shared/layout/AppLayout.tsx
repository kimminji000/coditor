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
    <div className="min-h-screen relative overflow-hidden">
      {/* Dynamic Background */}
      <div className="fixed inset-0 bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900">
        {/* Animated Background Pattern */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.2),transparent_50%)] animate-pulse"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(99,102,241,0.15),transparent_50%)] animate-pulse delay-1000"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(14,165,233,0.15),transparent_50%)] animate-pulse delay-2000"></div>
        
        {/* Floating Orbs */}
        <div className="absolute top-20 left-20 w-32 h-32 bg-gradient-to-r from-blue-500/15 to-indigo-500/15 rounded-full blur-xl animate-bounce delay-300"></div>
        <div className="absolute top-40 right-32 w-24 h-24 bg-gradient-to-r from-cyan-500/15 to-blue-500/15 rounded-full blur-xl animate-bounce delay-700"></div>
        <div className="absolute bottom-32 left-1/3 w-28 h-28 bg-gradient-to-r from-indigo-500/15 to-blue-500/15 rounded-full blur-xl animate-bounce delay-1000"></div>
      </div>

      {/* Content Layer */}
      <div className="relative z-10">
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
    </div>
  )
}
