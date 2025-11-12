import React, { useState, useEffect } from 'react'

import type { TreeNode } from '../types/chat'

import { FolderActions } from './FolderActions'
import { FolderTree } from './FolderTree'
import type { SortOption } from './modals/SortModal'
import { SidebarHeader } from './SidebarHeader'
import { SidebarSearch } from './SidebarSearch'

interface ChatSidebarProps {
  data: TreeNode[]
  isCollapsed?: boolean
  onToggleCollapse?: () => void
  onSelectNode?: (node: TreeNode) => void
  onNewChat?: () => void
}

/**
 * Main chat sidebar component
 * Combines header, search, tree view, and folder management
 */

export const ChatSidebar: React.FC<ChatSidebarProps> = ({
  data,
  isCollapsed = false,
  onToggleCollapse,
  onSelectNode,
  onNewChat,
}) => {
  const [searchTerm, setSearchTerm] = useState('')
  const [sidebarHeight, setSidebarHeight] = useState(window.innerHeight)

  useEffect(() => {
    const handleResize = () => {
      setSidebarHeight(window.innerHeight)
    }

    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const sidebarWidth = isCollapsed ? 64 : 320
  const treeHeight = sidebarHeight - 220 // Subtract header, search, and folder actions height

  const handleCreateFolder = (folderName: string) => {
    console.log('Created folder:', folderName)
    // TODO: Implement folder creation in tree data
  }

  const handleBulkAction = (
    action: 'move' | 'archive' | 'export' | 'delete',
  ) => {
    console.log('Bulk action:', action)
    // TODO: Implement bulk actions
  }

  const handleFilter = (tags: string[]) => {
    console.log('Filter by tags:', tags)
    // TODO: Implement tag filtering
  }

  const handleSort = (sortOption: SortOption) => {
    console.log('Sort by:', sortOption)
    // TODO: Implement sorting
  }

  const handleAddFolder = () => {
    console.log('Add folder clicked')
    // TODO: Implement add folder functionality
  }

  const handleEditFolder = () => {
    console.log('Edit folder clicked')
    // TODO: Implement edit folder functionality
  }

  const handleDeleteFolder = () => {
    console.log('Delete folder clicked')
    // TODO: Implement delete folder functionality
  }

  return (
    <aside
      className={`
        flex flex-col h-screen
        bg-gray-800 dark:bg-gray-900
        border-r border-gray-700 dark:border-gray-800
        transition-all duration-300 ease-in-out
      `}
      style={{ width: sidebarWidth }}
    >
      {/* Header */}
      <SidebarHeader
        isCollapsed={isCollapsed}
        onToggleCollapse={onToggleCollapse || (() => {})}
        onNewChat={onNewChat}
        onCreateFolder={handleCreateFolder}
        onBulkAction={handleBulkAction}
        onFilter={handleFilter}
        onSort={handleSort}
      />

      {/* Search */}
      <SidebarSearch
        value={searchTerm}
        onChange={setSearchTerm}
        isCollapsed={isCollapsed}
      />

      {/* Folder Actions */}
      {!isCollapsed && (
        <FolderActions
          onAdd={handleAddFolder}
          onEdit={handleEditFolder}
          onDelete={handleDeleteFolder}
        />
      )}

      {/* Tree View */}
      <div className="flex-1 overflow-hidden">
        {!isCollapsed && (
          <FolderTree
            data={data}
            width={sidebarWidth}
            height={treeHeight}
            searchTerm={searchTerm}
            onSelect={onSelectNode}
          />
        )}
      </div>
    </aside>
  )
}
