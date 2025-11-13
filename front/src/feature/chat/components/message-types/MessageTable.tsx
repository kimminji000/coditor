import React from 'react'
import { motion } from 'framer-motion'

import type { TableData } from '../../types/message'

interface MessageTableProps {
  data: TableData
}

/**
 * MessageTable Component
 * Displays tabular data in a clean, responsive format
 * Use case: Comparison data, structured information, statistics
 */
export const MessageTable: React.FC<MessageTableProps> = ({ data }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="my-4 overflow-x-auto rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm"
    >
      <table className="w-full border-collapse bg-white dark:bg-gray-800">
        {/* Table Caption */}
        {data.caption && (
          <caption className="px-4 py-3 text-sm font-medium text-gray-600 dark:text-gray-400 bg-gray-50 dark:bg-gray-900/50 text-left border-b border-gray-200 dark:border-gray-700">
            {data.caption}
          </caption>
        )}

        {/* Table Header */}
        <thead className="bg-gray-50 dark:bg-gray-900/50">
          <tr>
            {data.headers.map((header, index) => (
              <th
                key={index}
                className="px-4 py-3 text-left text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider border-b border-gray-200 dark:border-gray-700"
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>

        {/* Table Body */}
        <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
          {data.rows.map((row, rowIndex) => (
            <motion.tr
              key={rowIndex}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: rowIndex * 0.05 }}
              className="hover:bg-gray-50 dark:hover:bg-gray-900/30 transition-colors"
            >
              {row.map((cell, cellIndex) => (
                <td
                  key={cellIndex}
                  className="px-4 py-3 text-sm text-gray-800 dark:text-gray-200"
                >
                  {cell}
                </td>
              ))}
            </motion.tr>
          ))}
        </tbody>
      </table>
    </motion.div>
  )
}
