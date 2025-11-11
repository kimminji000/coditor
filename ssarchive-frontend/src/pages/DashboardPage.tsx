import React, { useState } from 'react'
import { NavigationBar } from '@components/dashboard/NavigationBar'
import { DashboardLayout } from '@components/dashboard/DashboardLayout'
import { ProjectListPanel } from '@components/dashboard/ProjectListPanel'
import { ChatPanel } from '@components/dashboard/ChatPanel'
import { MobileBottomNav } from '@components/dashboard/MobileBottomNav'

/**
 * DashboardPage Component
 * Main dashboard page with navigation and resizable panels
 */
export const DashboardPage: React.FC = () => {
  const [mobileActiveItem, setMobileActiveItem] = useState('home')

  return (
    <div className="h-screen flex flex-col bg-gray-50 dark:bg-gray-900">
      {/* Navigation Bar */}
      <div className="flex-shrink-0">
        <NavigationBar />
      </div>

      {/* Main Content - Resizable Panels */}
      <div className="flex-1 overflow-hidden">
        <DashboardLayout
          leftPanel={<ProjectListPanel />}
          rightPanel={<ChatPanel />}
          defaultLayout={[25, 75]}
        />
      </div>

      {/* Mobile Bottom Navigation */}
      <MobileBottomNav
        activeItem={mobileActiveItem}
        onItemChange={setMobileActiveItem}
      />
    </div>
  )
}

export default DashboardPage
