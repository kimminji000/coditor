import React from 'react'
import { NavLink } from 'react-router-dom'
import { navItems } from '@/shared/constants/navigation'

interface TopNavProps {
  searchQuery?: string
  onSearchChange?: (query: string) => void
  showSearch?: boolean
}

export const TopNav: React.FC<TopNavProps> = ({
  searchQuery = '',
  onSearchChange,
  showSearch = false,
}) => {
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (onSearchChange) {
      onSearchChange(e.target.value)
    }
  }

  return (
    <nav
      className="sticky top-0 z-50 bg-white border-b border-gray-200"
      aria-label="Main navigation"
    >
      <div className="max-w-7xl mx-auto px-12 py-4">
        <div className="flex items-center justify-between gap-8">
          {/* Logo / Brand */}
          <NavLink
            to="/explore"
            className="flex items-center gap-3 group"
            aria-label="SSArchive home"
          >
            <div className="text-2xl font-bold text-black group-hover:text-gray-600 transition-colors">
              SSArchive
            </div>
          </NavLink>

          {/* Navigation Links */}
          <div className="flex items-center gap-8">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `text-sm font-semibold tracking-tight transition-colors ${
                    isActive ? 'text-black' : 'text-gray-700 hover:text-black'
                  }`
                }
                aria-label={item.label}
              >
                {item.label}
              </NavLink>
            ))}
          </div>

          {/* Search Bar - 가장 오른쪽 */}
          {showSearch && (
            <div className="flex-1 max-w-md ml-auto">
              <label htmlFor="nav-search" className="sr-only">
                검색
              </label>
              <input
                id="nav-search"
                type="search"
                value={searchQuery}
                onChange={handleSearchChange}
                placeholder="Search projects..."
                className="w-full px-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:border-gray-400 focus:ring-1 focus:ring-gray-400 transition-colors"
                aria-label="프로젝트 검색"
              />
            </div>
          )}
        </div>
      </div>
    </nav>
  )
}
