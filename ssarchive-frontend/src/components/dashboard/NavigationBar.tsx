import React, { useState, useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { Github } from 'lucide-react'
import { Typography } from '@components/common'
import { NavigationTabs } from './NavigationTabs'
import { NotificationBell } from './NotificationBell'
import { ProfileDropdown } from './ProfileDropdown'
import { cn } from '@utils/cn'

/**
 * NavigationBar Component Props
 */
export interface NavigationBarProps {
  /**
   * Additional CSS classes
   */
  className?: string
}

/**
 * NavigationBar Component
 * Main navigation bar with logo, tabs, notifications, and profile
 */
export const NavigationBar: React.FC<NavigationBarProps> = ({ className }) => {
  const location = useLocation()
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('projects')

  // Update active tab based on current route
  useEffect(() => {
    if (location.pathname === '/dashboard') {
      setActiveTab('projects')
    } else if (location.pathname === '/growth-report') {
      setActiveTab('reports')
    }
  }, [location.pathname])

  return (
    <nav
      className={cn(
        'w-full z-50 h-16',
        'bg-white dark:bg-gray-800',
        'border-b border-gray-200 dark:border-gray-700',
        'shadow-sm',
        className
      )}
    >
      <div className="h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-full flex items-center justify-between gap-8">
          {/* Left Section - Logo & Tabs */}
          <div className="flex items-center gap-6">
            {/* Logo */}
            <button
              onClick={() => navigate('/dashboard')}
              className="flex items-center gap-2 focus:outline-none focus:ring-2 focus:ring-primary-500 rounded-lg p-1"
            >
              <div className="p-1.5 bg-primary-600 dark:bg-primary-500 rounded-lg">
                <Github className="w-5 h-5 text-white" />
              </div>
              <Typography
                variant="h5"
                className="hidden sm:block text-gray-900 dark:text-gray-100"
              >
                SSArchive
              </Typography>
            </button>

            {/* Navigation Tabs */}
            <NavigationTabs
              activeTab={activeTab}
              onTabChange={setActiveTab}
            />
          </div>

          {/* Right Section - Notifications & Profile */}
          <div className="flex items-center gap-2">
            {/* Notification Bell */}
            <NotificationBell />

            {/* Profile Dropdown */}
            <ProfileDropdown />
          </div>
        </div>
      </div>
    </nav>
  )
}

export default NavigationBar
