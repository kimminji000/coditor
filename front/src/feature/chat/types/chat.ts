/**
 * Chat feature types
 */

export interface TreeNode {
  id: string
  name: string
  type: 'folder' | 'chat' | 'project' | 'tag'
  children?: TreeNode[]
  metadata?: {
    createdAt?: string
    icon?: string
    badge?: string | number
    tags?: string[]
    resourceType?: 'project' | 'tag'
    resourceId?: string
  }
}

export interface ChatSession {
  id: string
  title: string
  lastMessage?: string
  timestamp: string
  tags?: string[]
}

export interface ChatFolder {
  id: string
  name: string
  chats: ChatSession[]
  subfolders?: ChatFolder[]
}
