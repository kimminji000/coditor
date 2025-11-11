import React from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FolderGit2, TrendingUp } from 'lucide-react'
import { cn } from '@utils/cn'

/**
 * Navigation tab item
 */
interface NavTab {
  id: string
  label: string
  icon: React.ReactNode
  path: string
}

/**
 * NavigationTabs Component Props
 */
export interface NavigationTabsProps {
  /**
   * Active tab ID
   */
  activeTab: string

  /**
   * Tab change handler
   */
  onTabChange: (tabId: string) => void

  /**
   * Additional CSS classes
   */
  className?: string
}

/**
 * Navigation tabs configuration
 */
const tabs: NavTab[] = [
  {
    id: 'projects',
    label: '내 프로젝트',
    icon: <FolderGit2 className="w-5 h-5" />,
    path: '/dashboard',
  },
  {
    id: 'reports',
    label: '성장 리포트',
    icon: <TrendingUp className="w-5 h-5" />,
    path: '/growth-report',
  },
]

/**
 * NavigationTabs Component
 * Tab navigation for dashboard sections
 */
export const NavigationTabs: React.FC<NavigationTabsProps> = ({
  activeTab,
  onTabChange,
  className,
}) => {
  const navigate = useNavigate()

  const handleTabClick = (tab: NavTab) => {
    onTabChange(tab.id)
    navigate(tab.path)
  }

  return (
    <nav className={cn('hidden md:flex items-center gap-1', className)}>
      {tabs.map((tab) => {
        const isActive = tab.id === activeTab

        return (
          <button
            key={tab.id}
            onClick={() => handleTabClick(tab)}
            className={cn(
              'relative flex items-center gap-2 px-4 py-2 rounded-lg',
              'text-sm font-medium transition-colors',
              'focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2',
              isActive
                ? 'text-primary-600 dark:text-primary-400'
                : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-800'
            )}
          >
            {tab.icon}
            <span>{tab.label}</span>

            {/* Active indicator */}
            {isActive && (
              <motion.div
                layoutId="activeTab"
                className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary-600 dark:bg-primary-400"
                transition={{
                  type: 'spring',
                  stiffness: 380,
                  damping: 30,
                }}
              />
            )}
          </button>
        )
      })}
    </nav>
  )
}

export default NavigationTabs
