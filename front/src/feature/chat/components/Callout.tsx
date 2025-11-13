import { motion } from 'framer-motion'
import React from 'react'
import {
  MdInfo,
  MdWarning,
  MdError,
  MdCheckCircle,
  MdLightbulb,
} from 'react-icons/md'

export type CalloutType = 'info' | 'warning' | 'error' | 'success' | 'tip'

interface CalloutProps {
  type?: CalloutType
  title?: string
  children: React.ReactNode
  icon?: React.ReactNode
}

/**
 * Callout Component
 * Highlighted box for important information
 * Use case: Tips, warnings, important notes, success messages
 */
export const Callout: React.FC<CalloutProps> = ({
  type = 'info',
  title,
  children,
  icon,
}) => {
  // Styling configuration by type
  const styles = {
    info: {
      container:
        'bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800',
      icon: 'text-blue-600 dark:text-blue-400',
      title: 'text-blue-900 dark:text-blue-300',
      content: 'text-blue-800 dark:text-blue-200',
      defaultIcon: <MdInfo className="w-5 h-5" />,
    },
    warning: {
      container:
        'bg-yellow-50 dark:bg-yellow-900/20 border-yellow-200 dark:border-yellow-800',
      icon: 'text-yellow-600 dark:text-yellow-400',
      title: 'text-yellow-900 dark:text-yellow-300',
      content: 'text-yellow-800 dark:text-yellow-200',
      defaultIcon: <MdWarning className="w-5 h-5" />,
    },
    error: {
      container:
        'bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800',
      icon: 'text-red-600 dark:text-red-400',
      title: 'text-red-900 dark:text-red-300',
      content: 'text-red-800 dark:text-red-200',
      defaultIcon: <MdError className="w-5 h-5" />,
    },
    success: {
      container:
        'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800',
      icon: 'text-green-600 dark:text-green-400',
      title: 'text-green-900 dark:text-green-300',
      content: 'text-green-800 dark:text-green-200',
      defaultIcon: <MdCheckCircle className="w-5 h-5" />,
    },
    tip: {
      container:
        'bg-purple-50 dark:bg-purple-900/20 border-purple-200 dark:border-purple-800',
      icon: 'text-purple-600 dark:text-purple-400',
      title: 'text-purple-900 dark:text-purple-300',
      content: 'text-purple-800 dark:text-purple-200',
      defaultIcon: <MdLightbulb className="w-5 h-5" />,
    },
  }

  const style = styles[type]

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`my-4 p-4 rounded-lg border ${style.container}`}
    >
      <div className="flex gap-3">
        {/* Icon */}
        <div className={`flex-shrink-0 ${style.icon}`}>
          {icon || style.defaultIcon}
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          {/* Title */}
          {title && (
            <div className={`font-semibold mb-1 ${style.title}`}>{title}</div>
          )}

          {/* Children Content */}
          <div className={`text-sm leading-relaxed ${style.content}`}>
            {children}
          </div>
        </div>
      </div>
    </motion.div>
  )
}

/**
 * Convenience components for specific callout types
 */
export const InfoCallout: React.FC<Omit<CalloutProps, 'type'>> = (props) => (
  <Callout type="info" {...props} />
)

export const WarningCallout: React.FC<Omit<CalloutProps, 'type'>> = (props) => (
  <Callout type="warning" {...props} />
)

export const ErrorCallout: React.FC<Omit<CalloutProps, 'type'>> = (props) => (
  <Callout type="error" {...props} />
)

export const SuccessCallout: React.FC<Omit<CalloutProps, 'type'>> = (props) => (
  <Callout type="success" {...props} />
)

export const TipCallout: React.FC<Omit<CalloutProps, 'type'>> = (props) => (
  <Callout type="tip" {...props} />
)
