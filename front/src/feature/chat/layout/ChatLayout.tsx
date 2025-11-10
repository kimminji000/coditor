import React from 'react'
import { Outlet, useLocation, useNavigate } from 'react-router-dom'

import { LeftNavigation } from '../components/LeftNavigation'

/**
 * Shared layout for all chat-related pages
 * Includes LeftNavigation and renders child routes via Outlet
 */

export const ChatLayout: React.FC = () => {
  const location = useLocation()
  const navigate = useNavigate()

  // Determine active item based on current path
  const getActiveItem = () => {
    const path = location.pathname
    if (path.includes('/projects')) return 'projects'
    if (path.includes('/tags')) return 'tags'
    if (path.includes('/dashboard')) return 'dashboard'
    return 'chat'
  }

  const handleNavigation = (itemId: string) => {
    const routes: Record<string, string> = {
      chat: '/chat',
      dashboard: '/chat/dashboard',
      projects: '/chat/projects',
      tags: '/chat/tags',
    }

    const targetRoute = routes[itemId]
    if (targetRoute) {
      navigate(targetRoute)
    }
  }

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
      <LeftNavigation activeItem={getActiveItem()} onItemClick={handleNavigation} />
      <Outlet />
    </div>
  )
}
