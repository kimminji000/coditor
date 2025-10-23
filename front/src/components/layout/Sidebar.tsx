import React from 'react'
import { NavLink } from 'react-router-dom'
import logoGif from '@/assets/logo.gif'

interface SidebarItem {
  to: string
  label: string
}

const navItems: readonly SidebarItem[] = [
  { to: '/explore', label: '프로젝트 탐색' },
  { to: '/registration', label: '아이디어 등록' },
]

const SidebarComponent: React.FC = () => {
  return (
    <aside className="hidden md:flex md:flex-col md:w-64 bg-white border-r border-gray-200">
      <div className="p-6">
        {/* 로고 영역 - GIF를 넣을 수 있는 구조 */}
        <div className="logo-container">
          <div className="h-14 w-14 rounded-xl overflow-hidden bg-primary-600 flex items-center justify-center">
            {/* GIF 이미지를 여기에 넣어주세요 */}
            <img
              src={logoGif}
              alt="SSArchive 로고"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
        <div className="mt-4 text-2xl font-bold text-gray-900">SSArchive</div>
        <div className="text-sm text-gray-500">씨카이브</div>
      </div>
      <nav className="px-4 space-y-2" aria-label="사이드바 메뉴">
        <div className="px-2 text-xs font-semibold text-gray-500">메뉴</div>
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) => `
              flex items-center gap-3 h-12 px-4 rounded-xl
              ${isActive ? 'bg-primary-600 text-white' : 'bg-gray-50 text-gray-700 hover:bg-gray-100'}
            `}
            aria-label={item.label}
          >
            <span className="text-sm font-medium">{item.label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}

export const Sidebar = React.memo(SidebarComponent)
