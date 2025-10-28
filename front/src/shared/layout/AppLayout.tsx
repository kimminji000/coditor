import React from 'react'
import { TopNav } from '@/shared/layout/TopNav'
import { TopMarquee } from '@/shared/TopMarquee'

interface AppLayoutProps {
  children: React.ReactNode
  searchQuery?: string
  onSearchChange?: (query: string) => void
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
  onSearchChange,
  showSearch = false,
}) => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Marquee - 모든 페이지에서 기본 적용 */}
      <TopMarquee items={marqueeItems} speedMs={40000} fullBleed />

      {/* Top Navigation Bar */}
      <TopNav
        searchQuery={searchQuery}
        onSearchChange={onSearchChange}
        showSearch={showSearch}
      />

      {/* Main Content - 좌우 여백 증가 */}
      <main className="max-w-7xl mx-auto px-12 py-8">{children}</main>
    </div>
  )
}
