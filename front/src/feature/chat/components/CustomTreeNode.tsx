import React from 'react'
import type { NodeRendererProps } from 'react-arborist'
import { MdFolder, MdFolderOpen, MdChat, MdSettings } from 'react-icons/md'

import type { TreeNode } from '../types/chat'

/**
 * Custom tree node component for React-Arborist
 * Styled with TailwindCSS
 */

export const CustomTreeNode: React.FC<NodeRendererProps<TreeNode>> = ({
  node,
  style,
  dragHandle,
}) => {
  const getIcon = () => {
    if (node.data.metadata?.icon) {
      return <span className="text-lg">{node.data.metadata.icon}</span>
    }

    switch (node.data.type) {
      case 'folder':
        return node.isOpen ? (
          <MdFolderOpen className="w-4 h-4 text-blue-500" />
        ) : (
          <MdFolder className="w-4 h-4 text-blue-500" />
        )
      case 'project':
        return <MdSettings className="w-4 h-4 text-gray-500" />
      case 'chat':
      default:
        return <MdChat className="w-4 h-4 text-gray-400" />
    }
  }

  return (
    <div
      ref={dragHandle}
      style={style}
      className={`
        flex items-center gap-2 px-3 py-2.5 rounded-lg mx-2
        cursor-pointer transition-all duration-200
        ${
          node.state.isSelected
            ? 'bg-gray-700 dark:bg-gray-750 text-gray-100 dark:text-gray-200'
            : 'hover:bg-gray-700/50 dark:hover:bg-gray-750/50 text-gray-300 dark:text-gray-400'
        }
        ${node.willReceiveDrop ? 'bg-gray-700 dark:bg-gray-750' : ''}
      `}
      onClick={() => node.toggle()}
    >
      {/* Icon */}
      <div className="flex-shrink-0">{getIcon()}</div>

      {/* Name */}
      <span className="flex-1 text-sm font-medium truncate">
        {node.data.name}
      </span>

      {/* Badge (count) */}
      {node.data.metadata?.badge && (
        <span className="flex-shrink-0 px-2 py-0.5 text-xs font-semibold rounded-full bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-300">
          {node.data.metadata.badge}
        </span>
      )}

      {/* Timestamp */}
      {node.data.metadata?.createdAt && (
        <span className="flex-shrink-0 text-xs text-gray-400 dark:text-gray-500">
          {node.data.metadata.createdAt}
        </span>
      )}
    </div>
  )
}
