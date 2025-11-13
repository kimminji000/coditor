import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MdExpandMore } from 'react-icons/md'

import type { AccordionSection } from '../../types/message'

interface MessageAccordionProps {
  data: AccordionSection[]
}

/**
 * MessageAccordion Component
 * Collapsible sections for organizing detailed information
 * Use case: FAQ, detailed explanations, multi-part answers
 */
export const MessageAccordion: React.FC<MessageAccordionProps> = ({
  data,
}) => {
  const [openSections, setOpenSections] = useState<Set<string>>(
    new Set(data.filter((s) => s.defaultOpen).map((s) => s.id))
  )

  const toggleSection = (id: string) => {
    setOpenSections((prev) => {
      const newSet = new Set(prev)
      if (newSet.has(id)) {
        newSet.delete(id)
      } else {
        newSet.add(id)
      }
      return newSet
    })
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="my-4 space-y-2"
    >
      {data.map((section, index) => {
        const isOpen = openSections.has(section.id)

        return (
          <motion.div
            key={section.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 shadow-sm overflow-hidden"
          >
            {/* Section Header */}
            <button
              onClick={() => toggleSection(section.id)}
              className="w-full flex items-center justify-between p-4 text-left hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
            >
              <span className="text-sm font-medium text-gray-900 dark:text-gray-100 flex-1">
                {section.title}
              </span>
              <motion.div
                animate={{ rotate: isOpen ? 180 : 0 }}
                transition={{ duration: 0.2 }}
                className="flex-shrink-0 ml-2"
              >
                <MdExpandMore className="w-5 h-5 text-gray-500 dark:text-gray-400" />
              </motion.div>
            </button>

            {/* Section Content */}
            <AnimatePresence>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="overflow-hidden"
                >
                  <div className="px-4 pb-4 pt-2 text-sm text-gray-700 dark:text-gray-300 leading-relaxed border-t border-gray-100 dark:border-gray-700">
                    {section.content}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )
      })}
    </motion.div>
  )
}
