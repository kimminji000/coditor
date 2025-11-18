import React, { useState } from 'react'
import type { NodeRendererProps } from 'react-arborist'
import { MdFolder, MdFolderOpen, MdChat } from 'react-icons/md'
import { useNavigate } from 'react-router-dom'

import type { TreeNode } from '../types/chat'

import {
  createProjectBookmark,
  deleteProjectBookmark,
} from '@/feature/projects/api'
import { createTagBookmark, deleteTagBookmark } from '@/feature/tags/api'

/**
 * Custom tree node component for React-Arborist
 * Styled with TailwindCSS
 * Supports bookmarking for project/tag nodes and navigation to detail pages
 */

export const CustomTreeNode: React.FC<NodeRendererProps<TreeNode>> = ({
  node,
  style,
  dragHandle,
}) => {
  const navigate = useNavigate()
  const [isBookmarked, setIsBookmarked] = useState(false)

  const getIcon = () => {
    switch (node.data.type) {
      case 'folder':
        // return node.isOpen ? (
        //   <MdFolderOpen className="w-4 h-4 text-blue-500" />
        // ) : (
        //   <MdFolder className="w-4 h-4 text-blue-500" />
        // )
        return null
      case 'project':
      case 'tag':
        return null
      case 'chat':
      default:
        return <MdChat className="w-4 h-4 text-gray-400" />
    }
  }

  const handleBookmarkClick = async (e: React.MouseEvent) => {
    e.stopPropagation()

    try {
      if (node.data.type === 'project' && node.data.metadata?.resourceId) {
        if (isBookmarked) {
          const response = await deleteProjectBookmark(
            node.data.metadata.resourceId,
          )
          if (response.ok) {
            setIsBookmarked(false)
          }
        } else {
          const response = await createProjectBookmark(
            node.data.metadata.resourceId,
          )
          if (response.ok) {
            setIsBookmarked(true)
          }
        }
      } else if (node.data.type === 'tag' && node.data.metadata?.resourceId) {
        if (isBookmarked) {
          const response = await deleteTagBookmark(
            node.data.metadata.resourceId,
          )
          if (response.ok) {
            setIsBookmarked(false)
          }
        } else {
          const response = await createTagBookmark(
            node.data.metadata.resourceId,
          )
          if (response.ok) {
            setIsBookmarked(true)
          }
        }
      }
    } catch (error) {
      console.error('북마크 업데이트 실패:', error)
    }
  }

  const handleNodeClick = () => {
    // 프로젝트/태그 노드 클릭 시 상세 페이지로 이동
    if (node.data.type === 'project' && node.data.metadata?.resourceId) {
      navigate(`/projects/${node.data.metadata.resourceId}`)
    } else if (node.data.type === 'tag' && node.data.metadata?.resourceId) {
      navigate(`/tags/${node.data.metadata.resourceId}`)
    } else {
      // 폴더나 채팅 노드는 토글
      node.toggle()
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
      onClick={handleNodeClick}
    >
      {/* Bookmark Star Button (for project/tag nodes) */}
      {(node.data.type === 'project' || node.data.type === 'tag') && (
        <button
          onClick={handleBookmarkClick}
          className="flex-shrink-0 p-1 rounded hover:bg-gray-600 dark:hover:bg-gray-700 transition-colors"
          aria-label="북마크"
        >
          <span
            className={`text-lg ${
              isBookmarked
                ? 'text-yellow-400'
                : 'text-gray-400 dark:text-gray-500'
            }`}
          >
            ★
          </span>
        </button>
      )}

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
