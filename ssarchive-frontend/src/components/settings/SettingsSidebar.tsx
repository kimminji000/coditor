import React from 'react'
import { User, Github, Bell, Shield, Settings as SettingsIcon, Database } from 'lucide-react'
import { Typography } from '@components/common'
import type { SettingsTab } from '../../types/settings'
import { cn } from '@utils/cn'

interface SettingsSidebarProps {
  activeTab: SettingsTab
  onTabChange: (tab: SettingsTab) => void
}

const menuItems: Array<{ id: SettingsTab; label: string; icon: typeof User }> = [
  { id: 'profile', label: '프로필', icon: User },
  { id: 'github', label: 'GitHub 연동', icon: Github },
  { id: 'notifications', label: '알림', icon: Bell },
  { id: 'security', label: '보안', icon: Shield },
  { id: 'general', label: '일반', icon: SettingsIcon },
  { id: 'data-privacy', label: '데이터 & 프라이버시', icon: Database },
]

export const SettingsSidebar: React.FC<SettingsSidebarProps> = ({ activeTab, onTabChange }) => {
  return (
    <div className="w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 p-4 hidden md:block">
      <Typography variant="h6" className="mb-4 px-3">
        설정
      </Typography>
      <nav className="space-y-1">
        {menuItems.map((item) => {
          const Icon = item.icon
          return (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className={cn(
                'w-full flex items-center gap-3 px-3 py-2 rounded-lg text-left transition-colors',
                activeTab === item.id
                  ? 'bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400'
                  : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
              )}
            >
              <Icon className="w-5 h-5" />
              <Typography variant="body" className={cn(activeTab === item.id && 'font-medium')}>
                {item.label}
              </Typography>
            </button>
          )
        })}
      </nav>
    </div>
  )
}
