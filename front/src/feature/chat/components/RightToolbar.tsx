import React from 'react'
import {
  MdContentCopy,
  MdFormatPaint,
  MdSmartToy,
  MdSend,
} from 'react-icons/md'

/**
 * Right vertical toolbar
 * Based on TypingMind's right-side icons
 */

export const RightToolbar: React.FC = () => {
  const tools = [
    { id: 'copy', icon: <MdContentCopy className="w-5 h-5" />, label: 'Copy' },
    {
      id: 'format',
      icon: <MdFormatPaint className="w-5 h-5" />,
      label: 'Format',
    },
    { id: 'ai', icon: <MdSmartToy className="w-5 h-5" />, label: 'AI' },
    { id: 'send', icon: <MdSend className="w-5 h-5" />, label: 'Send' },
  ]

  return (
    <div className="fixed right-4 top-1/2 -translate-y-1/2 flex flex-col gap-3">
      {tools.map((tool) => (
        <button
          key={tool.id}
          className="
            w-12 h-12 rounded-full
            bg-white dark:bg-gray-800
            border border-gray-200 dark:border-gray-700
            flex items-center justify-center
            text-gray-600 dark:text-gray-400
            hover:bg-gray-50 dark:hover:bg-gray-750
            hover:text-gray-900 dark:hover:text-gray-200
            shadow-md hover:shadow-lg
            transition-all duration-200
          "
          aria-label={tool.label}
          title={tool.label}
        >
          {tool.icon}
        </button>
      ))}
    </div>
  )
}
