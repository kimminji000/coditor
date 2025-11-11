import React from 'react'
import { MdSearch } from 'react-icons/md'

interface SidebarSearchProps {
  value: string
  onChange: (value: string) => void
  placeholder?: string
  isCollapsed?: boolean
}

/**
 * Search input for sidebar
 */

export const SidebarSearch: React.FC<SidebarSearchProps> = ({
  value,
  onChange,
  placeholder = 'Search chats...',
  isCollapsed = false,
}) => {
  if (isCollapsed) {
    return (
      <div className="flex items-center justify-center p-3">
        <MdSearch className="w-5 h-5 text-gray-400" />
      </div>
    )
  }

  return (
    <div className="relative px-3 py-2">
      <div className="absolute left-6 top-1/2 -translate-y-1/2">
        <MdSearch className="w-4 h-4 text-gray-400" />
      </div>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="
          w-full pl-9 pr-3 py-2
          bg-gray-700 dark:bg-gray-750
          border border-gray-600 dark:border-gray-650
          rounded-lg
          text-sm text-gray-200 dark:text-gray-300
          placeholder-gray-400 dark:placeholder-gray-500
          focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-600
          transition-all duration-200
        "
      />
    </div>
  )
}
