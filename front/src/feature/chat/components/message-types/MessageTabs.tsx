import React, { useState } from 'react'
import { motion } from 'framer-motion'

import type { TabItem } from '../../types/message'

interface MessageTabsProps {
  data: TabItem[]
}

/**
 * MessageTabs Component
 * Tabbed interface for organizing related content
 * Use case: Code examples in multiple languages, alternative approaches, categorized information
 */
export const MessageTabs: React.FC<MessageTabsProps> = ({ data }) => {
  const [activeTab, setActiveTab] = useState(data[0]?.id || '')

  const activeContent =
    data.find((tab) => tab.id === activeTab)?.content || ''

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="my-4 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm overflow-hidden"
    >
      {/* Tab Headers */}
      <div className="flex border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900/50 overflow-x-auto">
        {data.map((tab) => {
          const isActive = activeTab === tab.id

          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`
                relative px-6 py-3 text-sm font-medium transition-colors whitespace-nowrap
                ${
                  isActive
                    ? 'text-blue-600 dark:text-blue-400'
                    : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
                }
              `}
            >
              {/* Icon */}
              {tab.icon && <span className="mr-2">{tab.icon}</span>}

              {/* Label */}
              {tab.label}

              {/* Active Indicator */}
              {isActive && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600 dark:bg-blue-400"
                  transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                />
              )}
            </button>
          )
        })}
      </div>

      {/* Tab Content */}
      <motion.div
        key={activeTab}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2 }}
        className="p-5 text-sm text-gray-700 dark:text-gray-300 leading-relaxed"
      >
        {activeContent}
      </motion.div>
    </motion.div>
  )
}
