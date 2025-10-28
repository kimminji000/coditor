import React from 'react'
<<<<<<< HEAD:front/src/components/layout/AppLayout.tsx
import { Sidebar } from '@/components/layout/Sidebar'
import { TopMarquee } from '@/components/TopMarquee'
=======
import { Sidebar } from '@/shared/layout/Sidebar'
>>>>>>> 2258b71cf6afcb22f2f4cb5d8c543fdd4f0c0595:front/src/shared/layout/AppLayout.tsx

interface AppLayoutProps {
  children: React.ReactNode
}

const AppLayoutComponent: React.FC<AppLayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* 상단 마키: viewport 전폭으로 배치 (URL바 바로 아래부터 시작) */}
      <div className="w-full">
        <TopMarquee
          items={[
            'React',
            'TypeScript',
            'Vite',
            'TailwindCSS',
            'React Router',
            'ESLint + Prettier',
            'Feature-driven Architecture',
            'Domain: Explore',
            'Domain: Registration',
            'A11y-first UI',
          ]}
          speedMs={28000}
          ariaLabel="상단 기술 스택 및 프로젝트 도메인 마키"
          fullBleed
        />
      </div>
      <div className="mx-auto max-w-[1440px]">
        <div className="flex">
          <Sidebar />
          <main className="flex-1 p-4 md:p-8">{children}</main>
        </div>
      </div>
    </div>
  )
}

export const AppLayout = React.memo(AppLayoutComponent)
