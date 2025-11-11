import React, { useEffect } from 'react'
import { NavigationBar } from '@components/dashboard/NavigationBar'
import { SettingsSidebar } from '@components/settings/SettingsSidebar'
import { ProfileSettings } from '@components/settings/ProfileSettings'
import { GitHubSettings } from '@components/settings/GitHubSettings'
import { NotificationSettings } from '@components/settings/NotificationSettings'
import { SecuritySettings } from '@components/settings/SecuritySettings'
import { GeneralSettings } from '@components/settings/GeneralSettings'
import { DataPrivacySettings } from '@components/settings/DataPrivacySettings'
import { useSettingsStore } from '../stores/settingsStore'

/**
 * SettingsPage Component
 * Comprehensive settings interface with tabbed navigation
 */
export const SettingsPage: React.FC = () => {
  const { activeTab, setActiveTab, loadSettings, settings } = useSettingsStore()

  useEffect(() => {
    loadSettings()
  }, [loadSettings])

  if (!settings) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <NavigationBar />
        <div className="flex items-center justify-center h-[calc(100vh-64px)]">
          <div className="text-gray-600 dark:text-gray-400">Loading settings...</div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <NavigationBar />

      <div className="flex">
        {/* Sidebar */}
        <SettingsSidebar activeTab={activeTab} onTabChange={setActiveTab} />

        {/* Content */}
        <div className="flex-1 p-6 overflow-y-auto">
          <div className="max-w-4xl mx-auto">
            {/* Mobile Tab Selector */}
            <div className="md:hidden mb-6">
              <select
                value={activeTab}
                onChange={(e) => setActiveTab(e.target.value as any)}
                className="w-full px-3 py-2 border rounded-lg"
              >
                <option value="profile">프로필</option>
                <option value="github">GitHub 연동</option>
                <option value="notifications">알림</option>
                <option value="security">보안</option>
                <option value="general">일반</option>
                <option value="data-privacy">데이터 & 프라이버시</option>
              </select>
            </div>

            {/* Tab Content */}
            {activeTab === 'profile' && <ProfileSettings />}
            {activeTab === 'github' && <GitHubSettings />}
            {activeTab === 'notifications' && <NotificationSettings />}
            {activeTab === 'security' && <SecuritySettings />}
            {activeTab === 'general' && <GeneralSettings />}
            {activeTab === 'data-privacy' && <DataPrivacySettings />}
          </div>
        </div>
      </div>
    </div>
  )
}

export default SettingsPage
