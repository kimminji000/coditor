import { motion } from 'framer-motion'
import React, { useState } from 'react'
import { MdCheckBox, MdCheckBoxOutlineBlank } from 'react-icons/md'

import type { ChecklistItem } from '../../types/message'

interface MessageChecklistProps {
  data: ChecklistItem[]
}

/**
 * MessageChecklist Component
 * Interactive checklist for tasks, learning steps, or requirements
 * Use case: Learning roadmaps, setup steps, best practices
 */
export const MessageChecklist: React.FC<MessageChecklistProps> = ({
  data: initialData,
}) => {
  const [items, setItems] = useState(initialData)

  const toggleItem = (id: string) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, checked: !item.checked } : item,
      ),
    )
  }

  const completedCount = items.filter((item) => item.checked).length
  const totalCount = items.length
  const progress = (completedCount / totalCount) * 100

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="my-4 p-5 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm"
    >
      {/* Progress Header */}
      <div className="mb-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
            진행률
          </span>
          <span className="text-sm font-semibold text-blue-600 dark:text-blue-400">
            {completedCount}/{totalCount}
          </span>
        </div>
        <div className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-blue-500 to-indigo-500"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.5 }}
          />
        </div>
      </div>

      {/* Checklist Items */}
      <div className="space-y-2">
        {items.map((item, index) => (
          <motion.button
            key={item.id}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.05 }}
            onClick={() => !item.disabled && toggleItem(item.id)}
            disabled={item.disabled}
            className={`
              w-full flex items-start gap-3 p-3 rounded-lg text-left transition-all
              ${
                item.disabled
                  ? 'opacity-50 cursor-not-allowed'
                  : 'hover:bg-gray-50 dark:hover:bg-gray-700/50 cursor-pointer'
              }
              ${item.checked ? 'bg-blue-50 dark:bg-blue-900/20' : ''}
            `}
          >
            {/* Checkbox Icon */}
            <div className="flex-shrink-0 mt-0.5">
              {item.checked ? (
                <MdCheckBox className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              ) : (
                <MdCheckBoxOutlineBlank className="w-5 h-5 text-gray-400 dark:text-gray-500" />
              )}
            </div>

            {/* Item Text */}
            <span
              className={`
                text-sm flex-1 transition-all
                ${
                  item.checked
                    ? 'text-gray-500 dark:text-gray-400 line-through'
                    : 'text-gray-800 dark:text-gray-200'
                }
              `}
            >
              {item.text}
            </span>
          </motion.button>
        ))}
      </div>
    </motion.div>
  )
}
