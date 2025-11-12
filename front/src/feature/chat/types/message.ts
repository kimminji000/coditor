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

export interface MessageMetadata {
  type?: MessageType
  cardData?: CardData
  tableData?: TableData
  checklistData?: ChecklistItem[]
  accordionData?: AccordionSection[]
  tabsData?: TabItem[]
  comparisonData?: ComparisonData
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
