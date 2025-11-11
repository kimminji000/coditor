import React from 'react'
import { MdClose } from 'react-icons/md'
import { NavLink } from 'react-router-dom'

import { navItems } from '@/shared/constants/navigation'

interface Tag {
  id: string
  name: string
}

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
      className="sticky top-0 z-50 glass-card shadow-elevated-light dark:shadow-elevated-dark border-b border-secondary-300/30 dark:border-border-dark"
      aria-label="Main navigation"
    >
      <div className="mx-auto max-w-7xl px-12 py-4">
        <div className="flex items-center justify-between gap-8">
          {/* Logo / Brand */}
          <NavLink
            to="/"
            className="group flex items-center gap-3"
            aria-label="SSArchive home"
          >
            <div
              className="text-2xl font-bold bg-gradient-to-r from-primary-600 via-primary-400 to-secondary-300 bg-clip-text text-transparent transition-all duration-300 group-hover:scale-105"
              style={{ textShadow: '0 0 1px rgba(87, 170, 242, 0.3)' }}
            >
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
                  `rounded-lg px-4 py-2 text-sm font-semibold tracking-tight transition-all duration-300 ${
                    isActive
                      ? 'bg-gradient-to-r from-primary-500/15 to-secondary-300/25 text-primary-700 dark:text-primary-300 border border-primary-500/40 dark:border-secondary-300/30'
                      : 'text-gray-700 dark:text-text-dark-secondary hover:bg-secondary-200/30 dark:hover:bg-background-dark-elevated hover:text-primary-600 dark:hover:text-secondary-300'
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
            <div className="ml-auto flex-1 max-w-md">
              <label htmlFor="nav-search" className="sr-only">
                검색
              </label>
              <div
                onClick={handleSearchClick}
                className="group flex min-h-[48px] w-full cursor-pointer flex-wrap items-center gap-2 rounded-xl border border-secondary-300/40 dark:border-border-dark bg-background-light-card/60 dark:bg-background-dark-card/60 backdrop-blur-sm px-4 py-3 text-sm transition-all duration-300 hover:scale-[1.02] hover:border-primary-400/60 dark:hover:border-primary-400/40 hover:shadow-glow-primary focus:outline-none focus:ring-2 focus:ring-primary-400/50"
              >
                {/* 선택된 태그들 */}
                {selectedTags.length > 0 ? (
                  <>
                    {selectedTags.map((tag) => (
                      <span
                        key={tag.id}
                        className="inline-flex items-center gap-1 rounded-full border border-primary-500/30 dark:border-secondary-300/20 bg-gradient-to-r from-primary-500/15 to-secondary-300/20 dark:from-primary-600/25 dark:to-secondary-400/25 px-3 py-1 text-xs font-semibold text-primary-700 dark:text-primary-300"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <span>{tag.name}</span>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation()
                            handleTagRemove(tag.id)
                          }}
                          className="rounded-full p-0.5 transition-all duration-200 hover:bg-primary-400/20 hover:scale-110"
                          aria-label={`${tag.name} 태그 제거`}
                        >
                          <MdClose className="h-3 w-3" />
                        </button>
                      </span>
                    ))}
                    {/* 검색어가 있으면 표시 */}
                    {searchQuery && (
                      <span className="text-text-light-secondary dark:text-text-dark-secondary">
                        "{searchQuery}"
                      </span>
                    )}
                  </>
                ) : (
                  /* 태그가 없을 때는 기존 플레이스홀더 표시 */
                  <span className="transition-colors text-text-light-tertiary dark:text-text-dark-tertiary group-hover:text-primary-500 dark:group-hover:text-primary-400">
                    Search projects...
                  </span>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </nav>
  )
}
