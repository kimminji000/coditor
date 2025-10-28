import React from 'react'
import { NavLink } from 'react-router-dom'
import { FaTimes } from 'react-icons/fa'

import { navItems } from '@/shared/constants/navigation'
import type { Tag } from '@/feature/explore/types'

interface TopNavProps {
  searchQuery?: string
  selectedTags?: Tag[]
  onSearchClick?: () => void
  onTagRemove?: (tagId: string) => void
  showSearch?: boolean
}

export const TopNav: React.FC<TopNavProps> = ({
  searchQuery = '',
  selectedTags = [],
  onSearchClick,
  onTagRemove,
  showSearch = false,
}) => {
  const handleSearchClick = () => {
    if (onSearchClick) {
      onSearchClick()
    }
  }

  const handleTagRemove = (tagId: string) => {
    if (onTagRemove) {
      onTagRemove(tagId)
    }
  }

  return (
    <nav
      className="sticky top-0 z-50 bg-white/10 backdrop-blur-xl border-b border-white/20 shadow-lg"
      aria-label="Main navigation"
    >
      <div className="mx-auto max-w-7xl px-12 py-4">
        <div className="flex items-center justify-between gap-8">
          {/* Logo / Brand */}
          <NavLink
            to="/explore"
            className="group flex items-center gap-3"
            aria-label="SSArchive home"
          >
            <div className="text-2xl font-bold bg-gradient-to-r from-blue-400 via-indigo-400 to-cyan-400 bg-clip-text text-transparent transition-all duration-300 group-hover:scale-105">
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
                  `text-sm font-semibold tracking-tight transition-all duration-300 px-3 py-2 rounded-lg ${
                    isActive 
                      ? 'text-white bg-gradient-to-r from-blue-500/20 to-indigo-500/20 backdrop-blur-sm border border-white/30' 
                      : 'text-gray-700 hover:text-white hover:bg-white/10 hover:backdrop-blur-sm'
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
            <div className="ml-auto max-w-md flex-1">
              <label htmlFor="nav-search" className="sr-only">
                검색
              </label>
              <div
                onClick={handleSearchClick}
                className="w-full cursor-pointer rounded-xl bg-white/20 backdrop-blur-sm border border-white/30 px-4 py-3 text-sm transition-all duration-300 hover:bg-white/30 hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-blue-400/50 min-h-[48px] flex items-center gap-2 flex-wrap group"
              >
                {/* 선택된 태그들 */}
                {selectedTags.length > 0 ? (
                  <>
                    {selectedTags.map((tag) => (
                      <span
                        key={tag.id}
                        className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-blue-500/20 to-indigo-500/20 backdrop-blur-sm border border-white/40 px-3 py-1 text-xs font-medium text-white"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <span>{tag.name}</span>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation()
                            handleTagRemove(tag.id)
                          }}
                          className="rounded-full p-0.5 transition-all duration-200 hover:bg-white/20 hover:scale-110"
                          aria-label={`${tag.name} 태그 제거`}
                        >
                          <FaTimes className="h-3 w-3" />
                        </button>
                      </span>
                    ))}
                    {/* 검색어가 있으면 표시 */}
                    {searchQuery && (
                      <span className="text-white/80">"{searchQuery}"</span>
                    )}
                  </>
                ) : (
                  /* 태그가 없을 때는 기존 플레이스홀더 표시 */
                  <span className="text-white/60 group-hover:text-white/80 transition-colors">Search projects...</span>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </nav>
  )
}
