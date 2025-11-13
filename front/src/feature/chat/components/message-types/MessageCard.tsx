import { motion } from 'framer-motion'
import React from 'react'

import type { CardData } from '../../types/message'

interface MessageCardProps {
  data: CardData
}

/**
 * MessageCard Component
 * Displays information in a card format with optional actions
 * Use case: Feature suggestions, tips, recommendations
 */
export const MessageCard: React.FC<MessageCardProps> = ({ data }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="my-4 p-5 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-xl border border-blue-200 dark:border-blue-800 shadow-sm"
    >
      {/* Icon & Title */}
      <div className="flex items-start gap-3 mb-3">
        {data.icon && (
          <span className="text-2xl flex-shrink-0">{data.icon}</span>
        )}
        <h4 className="text-lg font-semibold text-gray-900 dark:text-gray-100 flex-1">
          {data.title}
        </h4>
      </div>

      {/* Description */}
      <p className="text-gray-700 dark:text-gray-300 mb-4 leading-relaxed">
        {data.description}
      </p>

      {/* Actions */}
      {data.actions && data.actions.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {data.actions.map((action, index) => {
            const baseClasses =
              'px-4 py-2 rounded-lg font-medium transition-all duration-200 text-sm'
            const variantClasses = {
              primary:
                'bg-blue-600 hover:bg-blue-700 text-white shadow-sm hover:shadow-md',
              secondary:
                'bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-900 dark:text-gray-100',
              link: 'text-blue-600 dark:text-blue-400 hover:underline',
            }

            const variant = action.variant || 'secondary'

            if (action.href) {
              return (
                <a
                  key={index}
                  href={action.href}
                  className={`${baseClasses} ${variantClasses[variant]}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {action.label}
                </a>
              )
            }

            return (
              <button
                key={index}
                className={`${baseClasses} ${variantClasses[variant]}`}
              >
                {action.label}
              </button>
            )
          })}
        </div>
      )}
    </motion.div>
  )
}
