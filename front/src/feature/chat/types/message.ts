/**
 * Chat message types
 */

// Message type variants for enhanced UX
export type MessageType =
  | 'text' // Standard text message
  | 'card' // Card with title, description, actions
  | 'table' // Tabular data display
  | 'checklist' // Interactive checklist items
  | 'accordion' // Collapsible sections
  | 'tabs' // Tabbed content
  | 'comparison' // Side-by-side comparison
  | 'mermaid' // Mermaid diagram visualization

// Metadata for different message types
export interface CardData {
  title: string
  description: string
  actions?: Array<{
    label: string
    variant?: 'primary' | 'secondary' | 'link'
    href?: string
  }>
  icon?: string
}

export interface TableData {
  headers: string[]
  rows: string[][]
  caption?: string
}

export interface ChecklistItem {
  id: string
  text: string
  checked: boolean
  disabled?: boolean
}

export interface AccordionSection {
  id: string
  title: string
  content: string
  defaultOpen?: boolean
}

export interface TabItem {
  id: string
  label: string
  content: string
  icon?: string
}

export interface ComparisonData {
  leftTitle: string
  rightTitle: string
  leftContent: string
  rightContent: string
  differences?: Array<{
    aspect: string
    left: string
    right: string
  }>
}

export interface MermaidData {
  diagram: string // Mermaid diagram syntax
  title?: string // Optional title
  description?: string // Optional description
}

export interface MessageMetadata {
  type?: MessageType
  cardData?: CardData
  tableData?: TableData
  checklistData?: ChecklistItem[]
  accordionData?: AccordionSection[]
  tabsData?: TabItem[]
  comparisonData?: ComparisonData
  mermaidData?: MermaidData // Mermaid diagram support
  citations?: Citation[] // Citation support
}

export interface ChatMessage {
  id: string
  role: 'user' | 'assistant' | 'system'
  content: string
  timestamp: string
  projectContext?: {
    id: string
    name: string
  }
  starterContext?: {
    id: string
    name: string
  }
  // Enhanced message type support
  metadata?: MessageMetadata
  isStreaming?: boolean // For fake streaming indicator
}

export interface ChatSession {
  id: string
  title: string
  messages: ChatMessage[]
  createdAt: string
  updatedAt: string
  projectContext?: {
    id: string
    name: string
  }
  starterContext?: {
    id: string
    name: string
  }
}

/**
 * Citation System Types
 * Provides references to user's own code, projects, and learning history
 * Similar to Perplexity's citation system
 */

export type CitationType = 'code' | 'project' | 'learning' | 'error_pattern'

// Base Citation interface
export interface BaseCitation {
  id: string
  type: CitationType
  title: string
  description?: string
}

// Code Citation: Reference to specific code in user's GitHub repos
export interface CodeCitation extends BaseCitation {
  type: 'code'
  repo: string // Repository name
  branch: string // Branch name (usually 'main' or 'master')
  filePath: string // Path to file (e.g., 'src/components/Button.tsx')
  startLine: number // Starting line number
  endLine: number // Ending line number
  codeSnippet: string // Actual code content
  githubUrl: string // Direct GitHub URL to the code
  language?: string // Programming language (for syntax highlighting)
  relevanceScore?: number // 0-1, how relevant this code is to the answer
}

// Project Citation: Reference to user's project
export interface ProjectCitation extends BaseCitation {
  type: 'project'
  projectId: string
  projectName: string
  projectUrl?: string // GitHub repo URL
  techStack: string[] // Technologies used
  relatedFiles?: string[] // Key files in the project
  createdAt: string
}

// Learning Citation: Reference to user's past learning
export interface LearningCitation extends BaseCitation {
  type: 'learning'
  topic: string
  completedAt: string
  relatedConcepts: string[]
  tilUrl?: string // URL to TIL document if saved
  summary: string // Brief summary of what was learned
}

// Error Pattern Citation: Reference to past troubleshooting
export interface ErrorPatternCitation extends BaseCitation {
  type: 'error_pattern'
  errorType: string
  solution: string
  resolvedAt: string
  troubleshootingLogUrl?: string
  preventionTips?: string[]
}

// Union type for all citation types
export type Citation =
  | CodeCitation
  | ProjectCitation
  | LearningCitation
  | ErrorPatternCitation
