import type { TreeNode } from '../types/chat'

/**
 * Mock tree data for sidebar
 * Reorganized into main folders:
 * - Logs: Chat conversation history
 * - My_Repo: Personal project repositories
 * - Context: User context information (맥락 정보)
 * - Artifacts: Generated documents (TIL, Troubleshooting Logs, Project Ideas)
 * - Archive: Platform-curated SSAFY projects
 * - Tags: Technology tags
 */

export const mockTreeData: TreeNode[] = [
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
    id: 'context',
    name: 'Context',
    type: 'folder',
    metadata: {
      icon: '🧠',
      badge: 7,
      resourceType: 'context',
    },
    children: [
      {
        id: 'context-profile',
        name: 'Profile',
        type: 'folder',
        metadata: {
          icon: '👤',
          resourceType: 'context',
        },
        children: [
          {
            id: 'context-basic-info',
            name: 'basic_info.json',
            type: 'context-file',
            metadata: {
              icon: '📄',
              resourceType: 'context',
              contextType: 'profile',
              contextData: null, // Will be populated by ChatPage useEffect
            },
          },
          {
            id: 'context-tech-stack',
            name: 'tech_stack.json',
            type: 'context-file',
            metadata: {
              icon: '📄',
              resourceType: 'context',
              contextType: 'tech_stack',
              contextData: null,
            },
          },
        ],
      },
      {
        id: 'context-activity',
        name: 'Activity',
        type: 'folder',
        metadata: {
          icon: '📊',
          resourceType: 'context',
        },
        children: [
          {
            id: 'context-commits',
            name: 'recent_commits.json',
            type: 'context-file',
            metadata: {
              icon: '📄',
              resourceType: 'context',
              contextType: 'commits',
              contextData: null,
            },
          },
          {
            id: 'context-learning',
            name: 'learning_history.json',
            type: 'context-file',
            metadata: {
              icon: '📄',
              resourceType: 'context',
              contextType: 'learning',
              contextData: null,
            },
          },
          {
            id: 'context-troubleshooting',
            name: 'troubleshooting.json',
            type: 'context-file',
            metadata: {
              icon: '📄',
              resourceType: 'context',
              contextType: 'troubleshooting',
              contextData: null,
            },
          },
        ],
      },
      {
        id: 'context-projects',
        name: 'Projects',
        type: 'folder',
        metadata: {
          icon: '📁',
          resourceType: 'context',
        },
        children: [
          {
            id: 'context-active-projects',
            name: 'active_projects.json',
            type: 'context-file',
            metadata: {
              icon: '📄',
              resourceType: 'context',
              contextType: 'projects',
              contextData: null,
            },
          },
          {
            id: 'context-repos',
            name: 'repos_summary.json',
            type: 'context-file',
            metadata: {
              icon: '📄',
              resourceType: 'context',
              contextType: 'repos',
              contextData: null,
            },
          },
        ],
      },
      {
        id: 'context-stats',
        name: 'stats.json',
        type: 'context-file',
        metadata: {
          icon: '📄',
          resourceType: 'context',
          contextType: 'stats',
          contextData: null,
        },
      },
    ],
  },
  {
    id: 'artifacts',
    name: 'Artifacts',
    type: 'folder',
    metadata: {
      icon: '📄',
      badge: 0,
      resourceType: 'context',
    },
    children: [
      {
        id: 'artifacts-til',
        name: 'TIL',
        type: 'folder',
        metadata: {
          icon: '📚',
          badge: 0,
        },
        children: [],
      },
      {
        id: 'artifacts-troubleshooting',
        name: 'Troubleshooting_Logs',
        type: 'folder',
        metadata: {
          icon: '🔍',
          badge: 0,
        },
        children: [],
      },
      {
        id: 'artifacts-ideas',
        name: 'Project_Ideas',
        type: 'folder',
        metadata: {
          icon: '💡',
          badge: 0,
        },
        children: [],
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
        type: 'project',
        metadata: {
          createdAt: '1d',
          resourceType: 'project',
          resourceId: 'proj-001',
        },
      },
      {
        id: 'archive-smartfarm',
        name: 'SmartFarm - AI Agriculture',
        type: 'project',
        metadata: {
          createdAt: '3d',
          resourceType: 'project',
          resourceId: 'proj-002',
        },
      },
      {
        id: 'archive-edtech',
        name: 'EduConnect - EdTech Platform',
        type: 'project',
        metadata: {
          createdAt: '5d',
          resourceType: 'project',
          resourceId: 'proj-003',
        },
      },
      {
        id: 'archive-fintech',
        name: 'FinTrack - FinTech Solution',
        type: 'project',
        metadata: {
          createdAt: '1w',
          resourceType: 'project',
          resourceId: 'proj-004',
        },
      },
      {
        id: 'archive-mobility',
        name: 'SmartMove - Mobility Service',
        type: 'project',
        metadata: {
          createdAt: '1w',
          resourceType: 'project',
          resourceId: 'proj-005',
        },
      },
      {
        id: 'archive-food',
        name: 'FoodChain - Food Delivery',
        type: 'project',
        metadata: {
          createdAt: '2w',
          resourceType: 'project',
          resourceId: 'proj-006',
        },
      },
      {
        id: 'archive-realestate',
        name: 'HomeFind - Real Estate',
        type: 'project',
        metadata: {
          createdAt: '2w',
          resourceType: 'project',
          resourceId: 'proj-007',
        },
      },
      {
        id: 'archive-travel',
        name: 'TravelMate - Travel Platform',
        type: 'project',
        metadata: {
          createdAt: '3w',
          resourceType: 'project',
          resourceId: 'proj-008',
        },
      },
      {
        id: 'archive-social',
        name: 'SocialHub - Social Network',
        type: 'project',
        metadata: {
          createdAt: '3w',
          resourceType: 'project',
          resourceId: 'proj-009',
        },
      },
      {
        id: 'archive-game',
        name: 'GameVerse - Gaming Platform',
        type: 'project',
        metadata: {
          createdAt: '1mo',
          resourceType: 'project',
          resourceId: 'proj-010',
        },
      },
      {
        id: 'archive-fashion',
        name: 'StyleMatch - Fashion AI',
        type: 'project',
        metadata: {
          createdAt: '1mo',
          resourceType: 'project',
          resourceId: 'proj-011',
        },
      },
      {
        id: 'archive-energy',
        name: 'EcoGrid - Energy Management',
        type: 'project',
        metadata: {
          createdAt: '2mo',
          resourceType: 'project',
          resourceId: 'proj-012',
        },
      },
    ],
  },
  {
    id: 'tags',
    name: 'Tags',
    type: 'folder',
    metadata: {
      badge: 8,
    },
    children: [
      {
        id: 'tag-react',
        name: 'React',
        type: 'tag',
        metadata: {
          createdAt: '2w',
          resourceType: 'tag',
          resourceId: 'tag-001',
        },
      },
      {
        id: 'tag-typescript',
        name: 'TypeScript',
        type: 'tag',
        metadata: {
          createdAt: '2w',
          resourceType: 'tag',
          resourceId: 'tag-002',
        },
      },
      {
        id: 'tag-nodejs',
        name: 'Node.js',
        type: 'tag',
        metadata: {
          createdAt: '3w',
          resourceType: 'tag',
          resourceId: 'tag-003',
        },
      },
      {
        id: 'tag-mongodb',
        name: 'MongoDB',
        type: 'tag',
        metadata: {
          createdAt: '1mo',
          resourceType: 'tag',
          resourceId: 'tag-004',
        },
      },
      {
        id: 'tag-aws',
        name: 'AWS',
        type: 'tag',
        metadata: {
          createdAt: '1mo',
          resourceType: 'tag',
          resourceId: 'tag-005',
        },
      },
      {
        id: 'tag-docker',
        name: 'Docker',
        type: 'tag',
        metadata: {
          createdAt: '1mo',
          resourceType: 'tag',
          resourceId: 'tag-006',
        },
      },
      {
        id: 'tag-ai',
        name: 'Artificial Intelligence',
        type: 'tag',
        metadata: {
          createdAt: '2mo',
          resourceType: 'tag',
          resourceId: 'tag-007',
        },
      },
      {
        id: 'tag-iot',
        name: 'IoT',
        type: 'tag',
        metadata: {
          createdAt: '2mo',
          resourceType: 'tag',
          resourceId: 'tag-008',
        },
      },
    ],
  },
]
