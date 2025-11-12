import React, { useState } from 'react'
import {
  MdAdd,
  MdChevronLeft,
  MdChevronRight,
  MdFilterList,
  MdSort,
  MdCreateNewFolder,
  MdChecklist,
} from 'react-icons/md'

import { BulkActionMenu } from './modals/BulkActionMenu'
import { FilterModal } from './modals/FilterModal'
import { FolderCreateModal } from './modals/FolderCreateModal'
import type { SortOption } from './modals/SortModal'
import { SortModal } from './modals/SortModal'

interface SidebarHeaderProps {
  isCollapsed: boolean
  onToggleCollapse: () => void
  onNewChat?: () => void
  onCreateFolder?: (folderName: string) => void
  onBulkAction?: (action: 'move' | 'archive' | 'export' | 'delete') => void
  onFilter?: (tags: string[]) => void
  onSort?: (sortOption: SortOption) => void
}

/**
 * Sidebar header with controls
 * Integrated with modals for folder creation, bulk actions, filtering, and sorting
 */

export const SidebarHeader: React.FC<SidebarHeaderProps> = ({
  isCollapsed,
  onToggleCollapse,
  onNewChat,
  onCreateFolder,
  onBulkAction,
  onFilter,
  onSort,
}) => {
  const [isFolderCreateOpen, setIsFolderCreateOpen] = useState(false)
  const [isBulkActionOpen, setIsBulkActionOpen] = useState(false)
  const [isFilterOpen, setIsFilterOpen] = useState(false)
  const [isSortOpen, setIsSortOpen] = useState(false)
  const [currentSort, setCurrentSort] = useState<SortOption>('recent')

  const handleCreateFolder = (folderName: string) => {
    onCreateFolder?.(folderName)
    console.log('Created folder:', folderName)
  }

  const handleBulkMoveToFolder = () => {
    onBulkAction?.('move')
    console.log('Bulk action: Move to folder')
  }

  const handleBulkArchive = () => {
    onBulkAction?.('archive')
    console.log('Bulk action: Archive')
  }

  const handleBulkExport = () => {
    onBulkAction?.('export')
    console.log('Bulk action: Export')
  }

  const handleBulkDelete = () => {
    onBulkAction?.('delete')
    console.log('Bulk action: Delete')
  }

  const handleFilter = (tags: string[]) => {
    onFilter?.(tags)
    console.log('Filter by tags:', tags)
  }

  const handleSort = (sortOption: SortOption) => {
    setCurrentSort(sortOption)
    onSort?.(sortOption)
    console.log('Sort by:', sortOption)
  }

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
    <>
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
          <div className="flex items-center gap-1 relative">
            <button
              onClick={() => setIsFolderCreateOpen(!isFolderCreateOpen)}
              className="p-2 rounded-lg hover:bg-gray-700 transition-colors"
              aria-label="Create folder"
            >
              <MdCreateNewFolder className="w-4 h-4 text-gray-400" />
            </button>
            <button
              onClick={() => setIsBulkActionOpen(!isBulkActionOpen)}
              className="p-2 rounded-lg hover:bg-gray-700 transition-colors relative"
              aria-label="Bulk actions"
            >
              <MdChecklist className="w-4 h-4 text-gray-400" />
            </button>

            {/* Bulk Action Menu */}
            <BulkActionMenu
              isOpen={isBulkActionOpen}
              onClose={() => setIsBulkActionOpen(false)}
              selectedCount={0}
              onMoveToFolder={handleBulkMoveToFolder}
              onArchive={handleBulkArchive}
              onExport={handleBulkExport}
              onDelete={handleBulkDelete}
            />
          </div>
          <div className="flex items-center gap-1">
            <button
              onClick={() => setIsFilterOpen(true)}
              className="p-2 rounded-lg hover:bg-gray-700 transition-colors"
              aria-label="Filter"
            >
              <MdFilterList className="w-4 h-4 text-gray-400" />
            </button>
            <button
              onClick={() => setIsSortOpen(true)}
              className="p-2 rounded-lg hover:bg-gray-700 transition-colors"
              aria-label="Sort"
            >
              <MdSort className="w-4 h-4 text-gray-400" />
            </button>
          </div>
        </div>
      </div>

      {/* Folder Create Modal (inline) */}
      {isFolderCreateOpen && (
        <FolderCreateModal
          isOpen={isFolderCreateOpen}
          onClose={() => setIsFolderCreateOpen(false)}
          onConfirm={handleCreateFolder}
        />
      )}

      {/* Filter Modal */}
      <FilterModal
        isOpen={isFilterOpen}
        onClose={() => setIsFilterOpen(false)}
        onApply={handleFilter}
      />

      {/* Sort Modal */}
      <SortModal
        isOpen={isSortOpen}
        onClose={() => setIsSortOpen(false)}
        currentSort={currentSort}
        onApply={handleSort}
      />
    </>
  )
}
