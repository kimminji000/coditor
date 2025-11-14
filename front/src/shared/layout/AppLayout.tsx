import React from 'react'

import { Footer } from '@/shared/layout/Footer'
import { TopNav } from '@/shared/layout/TopNav'
import { TopMarquee } from '@/shared/TopMarquee'

interface Tag {
  id: string
  name: string
}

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
    <div className="min-h-screen relative overflow-hidden bg-gray-50 dark:bg-background-dark transition-colors duration-300 flex flex-col">
      {/* Dynamic Background - Light Mode */}
      <div className="fixed inset-0 bg-gradient-to-br from-gray-50 via-blue-50/30 to-purple-50/20 dark:bg-gradient-hero-dark">
        {/* Animated Background Pattern */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(87,170,242,0.05),transparent_70%)] dark:bg-[radial-gradient(circle_at_50%_50%,rgba(136,212,242,0.08),transparent_60%)] animate-pulse"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(136,107,242,0.04),transparent_70%)] dark:bg-[radial-gradient(circle_at_80%_20%,rgba(112,191,75,0.1),transparent_60%)] animate-pulse delay-1000"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(242,220,107,0.03),transparent_70%)] dark:bg-[radial-gradient(circle_at_20%_80%,rgba(87,170,242,0.08),transparent_60%)] animate-pulse delay-2000"></div>
      </div>

      {/* Content Layer */}
      <div className="relative z-10 flex flex-col min-h-screen">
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
        <main className="flex-1 mx-auto max-w-7xl px-12 py-8 w-full">
          {children}
        </main>

        {/* Footer */}
        <Footer />
      </div>
    </div>
  )
}
