import type { AIAgent } from '../types/agent'

/**
 * Mock AI agents data
 * Based on TypingMind's agent cards
 */

export const mockAgents: AIAgent[] = [
  {
    id: 'youtube-content-writer',
    name: 'YouTube Content Writer',
    description:
      'A YouTube content writer specialized in creating engaging and high-performing script ideas for YouTube videos.',
    icon: '🎬',
    iconBgColor: 'bg-red-500',
    category: 'content',
    capabilities: ['Script Writing', 'SEO Optimization', 'Content Strategy'],
  },
  {
    id: 'cold-email-template',
    name: 'Cold Email Template',
    description:
      'An email marketing expert specializing in cold emails. I have helped many people before to create cold email templates.',
    icon: '📧',
    iconBgColor: 'bg-orange-500',
    category: 'marketing',
    capabilities: ['Email Writing', 'Conversion Optimization', 'Copywriting'],
  },
  {
    id: 'strategic-market-analyst',
    name: 'Strategic Market Analyst',
    description:
      'Create a market analysis report for large companies covering market size, growth rates, competitive landscape.',
    icon: '📊',
    iconBgColor: 'bg-blue-500',
    category: 'analysis',
    capabilities: ['Market Research', 'Data Analysis', 'Strategic Planning'],
  },
  {
    id: 'pro-coder',
    name: 'Pro Coder',
    description:
      'Help you write code without overexplain things too much using only its internal knowledge and treat like a senior developer.',
    icon: '💻',
    iconBgColor: 'bg-gray-800',
    category: 'development',
    capabilities: ['Code Generation', 'Debugging', 'Architecture Design'],
  },
  {
    id: 'blog-image-generator',
    name: 'Blog Image Generator',
    description:
      'A blog image generator specialized in creating modern vector illustrations for blog covers.',
    icon: '🖼️',
    iconBgColor: 'bg-yellow-500',
    category: 'design',
    capabilities: ['Image Generation', 'Graphic Design', 'Visual Content'],
  },
  {
    id: 'graphic-designer',
    name: 'Graphic Designer',
    description:
      'A graphic designer who can help you with your graphic design needs, from creating logos to designing social media posts.',
    icon: '🎨',
    iconBgColor: 'bg-purple-500',
    category: 'design',
    capabilities: ['Logo Design', 'Branding', 'UI/UX Design'],
  },
]
