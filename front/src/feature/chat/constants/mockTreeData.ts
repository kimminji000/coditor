import type { TreeNode } from '../types/chat'

/**
 * Mock tree data for sidebar
 * Reorganized into 3 main folders:
 * - My_Repo: Personal project repositories
 * - Archive: Platform-curated SSAFY projects
 * - Logs: Chat conversation history
 */

export const mockTreeData: TreeNode[] = [
  {
    id: 'my-repo',
    name: 'My_Repo',
    type: 'folder',
    metadata: {
      badge: 5,
    },
    children: [
      {
        id: 'my-ecommerce',
        name: 'E-Commerce Platform',
        type: 'chat',
        metadata: {
          icon: '🛒',
          createdAt: '2d',
        },
      },
      {
        id: 'my-blog',
        name: 'Personal Blog System',
        type: 'chat',
        metadata: {
          icon: '📝',
          createdAt: '5d',
        },
      },
      {
        id: 'my-portfolio',
        name: 'Portfolio Website',
        type: 'chat',
        metadata: {
          icon: '💼',
          createdAt: '1w',
        },
      },
      {
        id: 'my-todo',
        name: 'Task Manager App',
        type: 'chat',
        metadata: {
          icon: '✓',
          createdAt: '2w',
        },
      },
      {
        id: 'my-chatbot',
        name: 'AI Chatbot Project',
        type: 'chat',
        metadata: {
          icon: '🤖',
          createdAt: '3w',
        },
      },
    ],
  },
  {
    id: 'archive',
    name: 'Archive',
    type: 'folder',
    metadata: {
      badge: 12,
    },
    children: [
      {
        id: 'archive-healthmate',
        name: 'HealthMate - IoT Healthcare',
        type: 'chat',
        metadata: {
          icon: '🏥',
          createdAt: '1d',
        },
      },
      {
        id: 'archive-smartfarm',
        name: 'SmartFarm - AI Agriculture',
        type: 'chat',
        metadata: {
          icon: '🌾',
          createdAt: '3d',
        },
      },
      {
        id: 'archive-edtech',
        name: 'EduConnect - EdTech Platform',
        type: 'chat',
        metadata: {
          icon: '📚',
          createdAt: '5d',
        },
      },
      {
        id: 'archive-fintech',
        name: 'FinTrack - FinTech Solution',
        type: 'chat',
        metadata: {
          icon: '💰',
          createdAt: '1w',
        },
      },
      {
        id: 'archive-mobility',
        name: 'SmartMove - Mobility Service',
        type: 'chat',
        metadata: {
          icon: '🚗',
          createdAt: '1w',
        },
      },
      {
        id: 'archive-food',
        name: 'FoodChain - Food Delivery',
        type: 'chat',
        metadata: {
          icon: '🍕',
          createdAt: '2w',
        },
      },
      {
        id: 'archive-realestate',
        name: 'HomeFind - Real Estate',
        type: 'chat',
        metadata: {
          icon: '🏠',
          createdAt: '2w',
        },
      },
      {
        id: 'archive-travel',
        name: 'TravelMate - Travel Platform',
        type: 'chat',
        metadata: {
          icon: '✈️',
          createdAt: '3w',
        },
      },
      {
        id: 'archive-social',
        name: 'SocialHub - Social Network',
        type: 'chat',
        metadata: {
          icon: '👥',
          createdAt: '3w',
        },
      },
      {
        id: 'archive-game',
        name: 'GameVerse - Gaming Platform',
        type: 'chat',
        metadata: {
          icon: '🎮',
          createdAt: '1mo',
        },
      },
      {
        id: 'archive-fashion',
        name: 'StyleMatch - Fashion AI',
        type: 'chat',
        metadata: {
          icon: '👗',
          createdAt: '1mo',
        },
      },
      {
        id: 'archive-energy',
        name: 'EcoGrid - Energy Management',
        type: 'chat',
        metadata: {
          icon: '⚡',
          createdAt: '2mo',
        },
      },
    ],
  },
  {
    id: 'logs',
    name: 'Logs',
    type: 'folder',
    metadata: {
      badge: 8,
    },
    children: [
      {
        id: 'log-react-hooks',
        name: 'React Hooks Discussion',
        type: 'chat',
        metadata: {
          icon: '💬',
          createdAt: '1h',
        },
      },
      {
        id: 'log-db-optimization',
        name: 'Database Optimization Tips',
        type: 'chat',
        metadata: {
          icon: '💬',
          createdAt: '3h',
        },
      },
      {
        id: 'log-api-design',
        name: 'REST API Design Patterns',
        type: 'chat',
        metadata: {
          icon: '💬',
          createdAt: '5h',
        },
      },
      {
        id: 'log-typescript',
        name: 'TypeScript Best Practices',
        type: 'chat',
        metadata: {
          icon: '💬',
          createdAt: '12h',
        },
      },
      {
        id: 'log-docker',
        name: 'Docker Containerization Guide',
        type: 'chat',
        metadata: {
          icon: '💬',
          createdAt: '1d',
        },
      },
      {
        id: 'log-algorithms',
        name: 'Algorithm Problem Solving',
        type: 'chat',
        metadata: {
          icon: '💬',
          createdAt: '2d',
        },
      },
      {
        id: 'log-security',
        name: 'Web Security Checklist',
        type: 'chat',
        metadata: {
          icon: '💬',
          createdAt: '3d',
        },
      },
      {
        id: 'log-testing',
        name: 'Unit Testing Strategies',
        type: 'chat',
        metadata: {
          icon: '💬',
          createdAt: '5d',
        },
      },
    ],
  },
]
