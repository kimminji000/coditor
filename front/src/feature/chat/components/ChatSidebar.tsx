import React, { useState, useEffect } from 'react'

import type { TreeNode } from '../types/chat'

import { FolderTree } from './FolderTree'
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
  const [activeTab, setActiveTab] = useState<'chat' | 'github'>('chat')

  useEffect(() => {
    const handleResize = () => {
      setSidebarHeight(window.innerHeight)
    }

    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const sidebarWidth = isCollapsed ? 64 : 320
  const treeHeight = sidebarHeight - 240 // Subtract header, search, tabs height

  // Filter data based on active tab and hide Assets, Projects, Context
  const filteredData = data.filter(
    (node) =>
      node.id !== 'artifacts' && node.id !== 'archive' && node.id !== 'context',
  )

  // Further filter based on active tab and remove folder structure for Chats
  const displayData = (() => {
    if (activeTab === 'chat') {
      const logsFolder = filteredData.find((node) => node.id === 'logs')
      // Return children directly instead of folder structure
      return logsFolder?.children || []
    } else {
      const githubFolder = filteredData.find((node) => node.id === 'my-repo')
      // Return children directly instead of folder structure
      return githubFolder?.children || []
    }
  })()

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
      />

      {/* Search */}
      <SidebarSearch
        value={searchTerm}
        onChange={setSearchTerm}
        isCollapsed={isCollapsed}
      />

      {/* Tabs - Bookmark style */}
      {!isCollapsed && (
        <div className="flex items-center gap-1 px-3 py-2 border-b border-gray-700 dark:border-gray-800">
          <button
            onClick={() => setActiveTab('chat')}
            className={`
              flex-1 px-3 py-2 rounded-lg text-sm font-medium transition-all
              ${
                activeTab === 'chat'
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'text-gray-400 hover:text-gray-200 hover:bg-gray-700'
              }
            `}
          >
            Chat
          </button>
          <button
            onClick={() => setActiveTab('github')}
            className={`
              flex-1 px-3 py-2 rounded-lg text-sm font-medium transition-all
              ${
                activeTab === 'github'
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'text-gray-400 hover:text-gray-200 hover:bg-gray-700'
              }
            `}
          >
            GitHub
          </button>
        </div>
      )}

      {/* Tree View */}
      <div className="flex-1 overflow-hidden">
        {!isCollapsed && (
          <FolderTree
            data={displayData}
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
