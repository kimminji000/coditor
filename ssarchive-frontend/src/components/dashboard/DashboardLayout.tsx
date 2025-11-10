import React, { useState, useEffect } from 'react'
import {
  Panel,
  PanelGroup,
  PanelResizeHandle,
} from 'react-resizable-panels'
import { GripVertical } from 'lucide-react'
import { cn } from '@utils/cn'

/**
 * DashboardLayout Component Props
 */
export interface DashboardLayoutProps {
  /**
   * Left panel content (ProjectListPanel)
   */
  leftPanel: React.ReactNode

  /**
   * Right panel content (ChatPanel)
   */
  rightPanel: React.ReactNode

  /**
   * Default layout widths [left%, right%]
   * @default [25, 75]
   */
  defaultLayout?: number[]

  /**
   * Additional CSS classes
   */
  className?: string
}

/**
 * DashboardLayout Component
 * Resizable two-panel layout for dashboard
 */
export const DashboardLayout: React.FC<DashboardLayoutProps> = ({
  leftPanel,
  rightPanel,
  defaultLayout = [25, 75],
  className,
}) => {
  const [isMobile, setIsMobile] = useState(false)
  const [activePanel, setActivePanel] = useState<'left' | 'right'>('left')

  // Check if mobile
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024)
    }

    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  // Load saved layout from localStorage
  const loadLayout = () => {
    try {
      const saved = localStorage.getItem('dashboard_layout')
      return saved ? JSON.parse(saved) : defaultLayout
    } catch {
      return defaultLayout
    }
  }

  // Save layout to localStorage
  const saveLayout = (sizes: number[]) => {
    try {
      localStorage.setItem('dashboard_layout', JSON.stringify(sizes))
    } catch (error) {
      console.error('Failed to save layout:', error)
    }
  }

  // Mobile view - single panel with tab switching
  if (isMobile) {
    return (
      <div className={cn('h-full flex flex-col', className)}>
        {/* Mobile Tab Selector */}
        <div className="flex border-b border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
          <button
            onClick={() => setActivePanel('left')}
            className={cn(
              'flex-1 py-3 text-sm font-medium transition-colors',
              activePanel === 'left'
                ? 'text-primary-600 dark:text-primary-400 border-b-2 border-primary-600'
                : 'text-gray-500 dark:text-gray-400'
            )}
          >
            프로젝트
          </button>
          <button
            onClick={() => setActivePanel('right')}
            className={cn(
              'flex-1 py-3 text-sm font-medium transition-colors',
              activePanel === 'right'
                ? 'text-primary-600 dark:text-primary-400 border-b-2 border-primary-600'
                : 'text-gray-500 dark:text-gray-400'
            )}
          >
            AI 채팅
          </button>
        </div>

        {/* Panel Content */}
        <div className="flex-1 overflow-hidden">
          {activePanel === 'left' ? leftPanel : rightPanel}
        </div>
      </div>
    )
  }

  // Desktop view - resizable panels
  return (
    <div className={cn('h-full', className)}>
      <PanelGroup
        direction="horizontal"
        onLayout={saveLayout}
        className="h-full"
      >
        {/* Left Panel - Project List */}
        <Panel
          defaultSize={loadLayout()[0]}
          minSize={15}
          maxSize={40}
          className="h-full"
        >
          <div className="h-full overflow-hidden bg-white dark:bg-gray-900">
            {leftPanel}
          </div>
        </Panel>

        {/* Resize Handle */}
        <PanelResizeHandle className="w-1 bg-gray-200 dark:bg-gray-700 hover:bg-primary-500 dark:hover:bg-primary-600 transition-colors relative group">
          <div className="absolute inset-y-0 -left-1 -right-1 flex items-center justify-center">
            <div className="p-1 rounded bg-gray-300 dark:bg-gray-600 opacity-0 group-hover:opacity-100 transition-opacity">
              <GripVertical className="w-4 h-4 text-gray-600 dark:text-gray-300" />
            </div>
          </div>
        </PanelResizeHandle>

        {/* Right Panel - Chat */}
        <Panel
          defaultSize={loadLayout()[1]}
          minSize={60}
          maxSize={85}
          className="h-full"
        >
          <div className="h-full overflow-hidden bg-gray-900">
            {rightPanel}
          </div>
        </Panel>
      </PanelGroup>
    </div>
  )
}

export default DashboardLayout
