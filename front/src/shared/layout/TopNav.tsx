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
      className="sticky top-0 z-50 border-b border-gray-200 bg-white"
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
            <div className="text-2xl font-bold text-black transition-colors group-hover:text-gray-600">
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
            <div className="ml-auto max-w-md flex-1">
              <label htmlFor="nav-search" className="sr-only">
                검색
              </label>
              <div
                onClick={handleSearchClick}
                className="w-full cursor-pointer rounded-lg border border-gray-200 px-4 py-2 text-sm transition-colors hover:border-gray-400 focus:border-gray-400 focus:outline-none focus:ring-1 focus:ring-gray-400 min-h-[40px] flex items-center gap-2 flex-wrap"
              >
                {/* 선택된 태그들 */}
                {selectedTags.length > 0 ? (
                  <>
                    {selectedTags.map((tag) => (
                      <span
                        key={tag.id}
                        className="inline-flex items-center gap-1 rounded border border-gray-200 bg-gray-100 px-2 py-1 text-xs font-medium text-gray-700"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <span>{tag.name}</span>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation()
                            handleTagRemove(tag.id)
                          }}
                          className="rounded-full p-0.5 transition-colors hover:bg-black/10"
                          aria-label={`${tag.name} 태그 제거`}
                        >
                          <FaTimes className="h-3 w-3" />
                        </button>
                      </span>
                    ))}
                    {/* 검색어가 있으면 표시 */}
                    {searchQuery && (
                      <span className="text-gray-600">"{searchQuery}"</span>
                    )}
                  </>
                ) : (
                  /* 태그가 없을 때는 기존 플레이스홀더 표시 */
                  <span className="text-gray-400">Search projects...</span>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </nav>
  )
}
