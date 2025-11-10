import type { TreeNode } from '../types/chat'

/**
 * Mock tree data for sidebar
 * Based on TypingMind's folder structure
 */

export const mockTreeData: TreeNode[] = [
  {
    id: 'examples',
    name: 'Examples',
    type: 'folder',
    metadata: {
      badge: 9,
    },
    children: [
      {
        id: 'coding-help',
        name: 'Coding Help',
        type: 'chat',
        metadata: {
          icon: '💻',
          createdAt: '11h',
        },
      },
      {
        id: 'market-analysis',
        name: 'Market Analysis',
        type: 'chat',
        metadata: {
          icon: '📊',
          createdAt: '11h',
        },
      },
      {
        id: 'snake-game',
        name: 'Snake Game',
        type: 'chat',
        metadata: {
          icon: '🎮',
          createdAt: '11h',
        },
      },
      {
        id: 'travel-guide',
        name: 'Travel Guide',
        type: 'chat',
        metadata: {
          icon: '✈️',
          createdAt: '11h',
        },
      },
      {
        id: 'generate-logo',
        name: 'Generate Logo',
        type: 'chat',
        metadata: {
          icon: '🎨',
          createdAt: '11h',
        },
      },
      {
        id: 'content-writing',
        name: 'Content Writing Assistant',
        type: 'chat',
        metadata: {
          icon: '✍️',
          createdAt: '11h',
        },
      },
      {
        id: 'legal-doc',
        name: 'Legal Doc',
        type: 'chat',
        metadata: {
          icon: '⚖️',
          createdAt: '11h',
        },
      },
      {
        id: 'sale-analysis',
        name: 'Sale Analysis',
        type: 'chat',
        metadata: {
          icon: '💰',
          createdAt: '11h',
        },
      },
      {
        id: 'english-improver',
        name: 'English Improver',
        type: 'chat',
        metadata: {
          icon: '📝',
          createdAt: '11h',
        },
      },
    ],
  },
  {
    id: 'project-settings',
    name: 'Project Settings',
    type: 'project',
    metadata: {
      icon: '⚙️',
    },
  },
]
