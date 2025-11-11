import React from 'react'
import { Tree } from 'react-arborist'

import type { TreeNode } from '../types/chat'

import { CustomTreeNode } from './CustomTreeNode'

interface FolderTreeProps {
  data: TreeNode[]
  width: number
  height: number
  searchTerm?: string
  onSelect?: (node: TreeNode) => void
}

/**
 * Folder tree component using React-Arborist
 * Provides virtualized rendering, drag-and-drop, and search
 */

export const FolderTree: React.FC<FolderTreeProps> = ({
  data,
  width,
  height,
  searchTerm = '',
  onSelect,
}) => {
  return (
    <Tree
      data={data}
      width={width}
      height={height}
      indent={24}
      rowHeight={44}
      overscanCount={5}
      openByDefault={false}
      initialOpenState={{ 'my-repo': true }}
      searchTerm={searchTerm}
      searchMatch={(node, term) =>
        node.data.name.toLowerCase().includes(term.toLowerCase())
      }
      onSelect={(nodes) => {
        if (nodes.length > 0 && onSelect) {
          onSelect(nodes[0].data)
        }
      }}
      className="bg-transparent"
    >
      {CustomTreeNode}
    </Tree>
  )
}
