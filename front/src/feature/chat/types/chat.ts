/**
 * Chat feature types
 */

export interface TreeNode {
  id: string
  name: string
  type: 'folder' | 'chat' | 'project' | 'tag' | 'context-file'
  children?: TreeNode[]
  metadata?: {
    createdAt?: string
    icon?: string
    badge?: string | number
    tags?: string[]
    resourceType?: 'project' | 'tag' | 'context'
    resourceId?: string
    contextData?: unknown // JSON data for context files (UserProfile, TechStackItem[], etc.)
    contextType?:
      | 'profile'
      | 'tech_stack'
      | 'commits'
      | 'learning'
      | 'troubleshooting'
      | 'projects'
      | 'repos'
      | 'stats'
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
