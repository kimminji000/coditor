import React from 'react'
import {
  MdAdd,
  MdChevronLeft,
  MdChevronRight,
  MdFilterList,
  MdSort,
  MdArchive,
  MdViewList,
} from 'react-icons/md'

interface SidebarHeaderProps {
  isCollapsed: boolean
  onToggleCollapse: () => void
  onNewChat?: () => void
  onFilter?: () => void
  onSort?: () => void
}

/**
 * Sidebar header with controls
 */

export const SidebarHeader: React.FC<SidebarHeaderProps> = ({
  isCollapsed,
  onToggleCollapse,
  onNewChat,
  onFilter,
  onSort,
}) => {
  if (isCollapsed) {
    return (
      <div className="flex flex-col items-center gap-3 p-3 border-b border-gray-700">
        <button
          onClick={onToggleCollapse}
          className="p-2 rounded-lg hover:bg-gray-700 transition-colors"
          aria-label="Expand sidebar"
        >
          <MdChevronRight className="w-5 h-5 text-gray-400" />
        </button>
        <button
          onClick={onNewChat}
          className="p-2 rounded-lg hover:bg-gray-700 transition-colors"
          aria-label="New chat"
        >
          <MdAdd className="w-5 h-5 text-gray-400" />
        </button>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-3 p-3 border-b border-gray-700">
      {/* Top row: Toggle and New Chat */}
      <div className="flex items-center gap-2">
        <button
          onClick={onToggleCollapse}
          className="p-2 rounded-lg hover:bg-gray-700 transition-colors flex-shrink-0"
          aria-label="Collapse sidebar"
        >
          <MdChevronLeft className="w-5 h-5 text-gray-400" />
        </button>
        <button
          onClick={onNewChat}
          className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white transition-colors font-medium"
          aria-label="New chat"
        >
          <MdAdd className="w-5 h-5" />
          <span className="text-sm">New chat</span>
        </button>
      </div>

      {/* Bottom row: Action icons */}
      <div className="flex items-center justify-between gap-1">
        <div className="flex items-center gap-1">
          <button
            className="p-2 rounded-lg hover:bg-gray-700 transition-colors"
            aria-label="Archive"
          >
            <MdArchive className="w-4 h-4 text-gray-400" />
          </button>
          <button
            className="p-2 rounded-lg hover:bg-gray-700 transition-colors"
            aria-label="List view"
          >
            <MdViewList className="w-4 h-4 text-gray-400" />
          </button>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={onFilter}
            className="p-2 rounded-lg hover:bg-gray-700 transition-colors"
            aria-label="Filter"
          >
            <MdFilterList className="w-4 h-4 text-gray-400" />
          </button>
          <button
            onClick={onSort}
            className="p-2 rounded-lg hover:bg-gray-700 transition-colors"
            aria-label="Sort"
          >
            <MdSort className="w-4 h-4 text-gray-400" />
          </button>
        </div>
      </div>
    </div>
  )
}
