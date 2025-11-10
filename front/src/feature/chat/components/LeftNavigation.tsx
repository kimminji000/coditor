import React from 'react'
import {
  MdChat,
  MdDescription,
  MdExtension,
  MdSmartToy,
  MdMenuBook,
  MdGroups,
  MdSettings,
} from 'react-icons/md'

interface NavItem {
  id: string
  icon: React.ReactNode
  label: string
  active?: boolean
}

interface LeftNavigationProps {
  activeItem?: string
  onItemClick?: (id: string) => void
}

/**
 * Left vertical navigation menu
 * Based on TypingMind's sidebar navigation
 */

export const LeftNavigation: React.FC<LeftNavigationProps> = ({
  activeItem = 'chat',
  onItemClick,
}) => {
  const navItems: NavItem[] = [
    { id: 'chat', icon: <MdChat className="w-6 h-6" />, label: 'Chat' },
    { id: 'agents', icon: <MdSmartToy className="w-6 h-6" />, label: 'Agents' },
    { id: 'prompts', icon: <MdDescription className="w-6 h-6" />, label: 'Prompts' },
    { id: 'plugins', icon: <MdExtension className="w-6 h-6" />, label: 'Plugins' },
    { id: 'models', icon: <MdSmartToy className="w-6 h-6" />, label: 'Models' },
    { id: 'kb', icon: <MdMenuBook className="w-6 h-6" />, label: 'KB' },
    { id: 'teams', icon: <MdGroups className="w-6 h-6" />, label: 'Teams' },
    { id: 'settings', icon: <MdSettings className="w-6 h-6" />, label: 'Settings' },
  ]

  return (
    <nav className="w-16 h-screen bg-gray-900 dark:bg-gray-950 flex flex-col items-center py-4 gap-2 border-r border-gray-800">
      {navItems.map((item) => (
        <button
          key={item.id}
          onClick={() => onItemClick?.(item.id)}
          className={`
            w-12 h-12 rounded-lg
            flex items-center justify-center
            transition-all duration-200
            ${
              activeItem === item.id
                ? 'bg-blue-600 text-white'
                : 'text-gray-400 hover:bg-gray-800 hover:text-gray-200'
            }
          `}
          aria-label={item.label}
          title={item.label}
        >
          {item.icon}
        </button>
      ))}
    </nav>
  )
}
