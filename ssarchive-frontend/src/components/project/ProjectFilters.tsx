import React, { useState } from 'react'
import { Search, X, SlidersHorizontal, ArrowUpDown } from 'lucide-react'
import { Menu } from '@headlessui/react'
import { Badge, Checkbox } from '@components/common'
import { useProjectStore } from '@stores/projectStore'
import type { ProjectSortBy } from '../../types/project'
import { cn } from '@utils/cn'

/**
 * ProjectFilters Component
 * Comprehensive filtering and sorting interface
 */
export const ProjectFilters: React.FC = () => {
  const {
    filters,
    sortBy,
    sortOrder,
    updateFilters,
    clearFilters,
    setSorting,
    getAvailableTechStacks,
    getAvailableLanguages,
  } = useProjectStore()

  const [searchValue, setSearchValue] = useState(filters.search)

  // Debounced search
  const handleSearchChange = (value: string) => {
    setSearchValue(value)
    const timer = setTimeout(() => {
      updateFilters({ search: value })
    }, 300)
    return () => clearTimeout(timer)
  }

  const availableTechStacks = getAvailableTechStacks()
  const availableLanguages = getAvailableLanguages()
  const statuses = [
    { value: 'active' as const, label: '활성' },
    { value: 'archived' as const, label: '보관됨' },
    { value: 'error' as const, label: '에러' },
  ]

  const sortOptions: { value: ProjectSortBy; label: string }[] = [
    { value: 'updated', label: '최근 업데이트' },
    { value: 'created', label: '생성일' },
    { value: 'name', label: '이름' },
    { value: 'stars', label: 'Stars' },
    { value: 'quality', label: '품질 점수' },
  ]

  const hasActiveFilters =
    filters.search ||
    filters.techStack.length > 0 ||
    filters.status.length > 0 ||
    filters.languages.length > 0

  return (
    <div className="px-4 py-3 space-y-3 border-b border-gray-200 dark:border-gray-700">
      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        <input
          type="search"
          value={searchValue}
          onChange={(e) => handleSearchChange(e.target.value)}
          placeholder="프로젝트 검색..."
          className={cn(
            'w-full pl-10 pr-10 py-2 rounded-lg text-sm',
            'bg-gray-50 dark:bg-gray-800',
            'border border-gray-200 dark:border-gray-700',
            'focus:outline-none focus:ring-2 focus:ring-primary-500'
          )}
        />
        {searchValue && (
          <button
            onClick={() => {
              setSearchValue('')
              updateFilters({ search: '' })
            }}
            className="absolute right-3 top-1/2 -translate-y-1/2 p-1 hover:bg-gray-200 dark:hover:bg-gray-700 rounded"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Filter & Sort Row */}
      <div className="flex items-center gap-2">
        {/* Tech Stack Filter */}
        <Menu as="div" className="relative">
          <Menu.Button className={cn(
            'flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm',
            'border border-gray-200 dark:border-gray-700',
            'hover:bg-gray-50 dark:hover:bg-gray-800',
            filters.techStack.length > 0 && 'bg-primary-50 dark:bg-primary-900/20 border-primary-500'
          )}>
            <SlidersHorizontal className="w-4 h-4" />
            <span>기술 스택</span>
            {filters.techStack.length > 0 && (
              <Badge size="sm" variant="primary">{filters.techStack.length}</Badge>
            )}
          </Menu.Button>
          <Menu.Items className="absolute left-0 mt-2 w-56 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 max-h-64 overflow-y-auto z-10">
            <div className="p-2">
              {availableTechStacks.map((tech) => (
                <Menu.Item key={tech}>
                  {() => (
                    <label className="flex items-center gap-2 px-2 py-1.5 hover:bg-gray-50 dark:hover:bg-gray-700 rounded cursor-pointer">
                      <Checkbox
                        checked={filters.techStack.includes(tech)}
                        onChange={(e) => {
                          const newTechStack = e.target.checked
                            ? [...filters.techStack, tech]
                            : filters.techStack.filter((t) => t !== tech)
                          updateFilters({ techStack: newTechStack })
                        }}
                      />
                      <span className="text-sm">{tech}</span>
                    </label>
                  )}
                </Menu.Item>
              ))}
            </div>
          </Menu.Items>
        </Menu>

        {/* Language Filter */}
        <Menu as="div" className="relative">
          <Menu.Button className={cn(
            'flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm',
            'border border-gray-200 dark:border-gray-700',
            'hover:bg-gray-50 dark:hover:bg-gray-800',
            filters.languages.length > 0 && 'bg-primary-50 dark:bg-primary-900/20 border-primary-500'
          )}>
            <span>언어</span>
            {filters.languages.length > 0 && (
              <Badge size="sm" variant="primary">{filters.languages.length}</Badge>
            )}
          </Menu.Button>
          <Menu.Items className="absolute left-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 max-h-64 overflow-y-auto z-10">
            <div className="p-2">
              {availableLanguages.map((lang) => (
                <Menu.Item key={lang}>
                  {() => (
                    <label className="flex items-center gap-2 px-2 py-1.5 hover:bg-gray-50 dark:hover:bg-gray-700 rounded cursor-pointer">
                      <Checkbox
                        checked={filters.languages.includes(lang)}
                        onChange={(e) => {
                          const newLanguages = e.target.checked
                            ? [...filters.languages, lang]
                            : filters.languages.filter((l) => l !== lang)
                          updateFilters({ languages: newLanguages })
                        }}
                      />
                      <span className="text-sm">{lang}</span>
                    </label>
                  )}
                </Menu.Item>
              ))}
            </div>
          </Menu.Items>
        </Menu>

        {/* Status Filter */}
        <Menu as="div" className="relative">
          <Menu.Button className={cn(
            'flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm',
            'border border-gray-200 dark:border-gray-700',
            'hover:bg-gray-50 dark:hover:bg-gray-800',
            filters.status.length > 0 && 'bg-primary-50 dark:bg-primary-900/20 border-primary-500'
          )}>
            <span>상태</span>
            {filters.status.length > 0 && (
              <Badge size="sm" variant="primary">{filters.status.length}</Badge>
            )}
          </Menu.Button>
          <Menu.Items className="absolute left-0 mt-2 w-40 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 z-10">
            <div className="p-2">
              {statuses.map((status) => (
                <Menu.Item key={status.value}>
                  {() => (
                    <label className="flex items-center gap-2 px-2 py-1.5 hover:bg-gray-50 dark:hover:bg-gray-700 rounded cursor-pointer">
                      <Checkbox
                        checked={filters.status.includes(status.value)}
                        onChange={(e) => {
                          const newStatus = e.target.checked
                            ? [...filters.status, status.value]
                            : filters.status.filter((s) => s !== status.value)
                          updateFilters({ status: newStatus })
                        }}
                      />
                      <span className="text-sm">{status.label}</span>
                    </label>
                  )}
                </Menu.Item>
              ))}
            </div>
          </Menu.Items>
        </Menu>

        {/* Sort */}
        <Menu as="div" className="relative ml-auto">
          <Menu.Button className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800">
            <ArrowUpDown className="w-4 h-4" />
            <span>{sortOptions.find(o => o.value === sortBy)?.label}</span>
          </Menu.Button>
          <Menu.Items className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 z-10">
            <div className="p-2">
              {sortOptions.map((option) => (
                <Menu.Item key={option.value}>
                  {() => (
                    <button
                      onClick={() => setSorting(option.value, sortBy === option.value && sortOrder === 'asc' ? 'desc' : 'asc')}
                      className={cn(
                        'w-full text-left px-3 py-2 rounded text-sm',
                        'hover:bg-gray-50 dark:hover:bg-gray-700',
                        sortBy === option.value && 'bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400'
                      )}
                    >
                      {option.label}
                    </button>
                  )}
                </Menu.Item>
              ))}
            </div>
          </Menu.Items>
        </Menu>

        {/* Clear Filters */}
        {hasActiveFilters && (
          <button
            onClick={clearFilters}
            className="px-3 py-1.5 text-sm text-error-600 dark:text-error-400 hover:underline"
          >
            초기화
          </button>
        )}
      </div>
    </div>
  )
}

export default ProjectFilters
