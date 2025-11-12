import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, Navigate, RouterProvider } from 'react-router-dom'

import { ChatLayout } from '@/feature/chat/layout/ChatLayout'
import { ChatPage } from '@/feature/chat/pages/ChatPage'
import { DashboardPage } from '@/feature/chat/pages/DashboardPage'
import { ProjectsDetailPage } from '@/feature/projects/pages/ProjectsDetailPage'
import { ProjectsPage } from '@/feature/projects/pages/ProjectsPage'
import { TagDetailPage } from '@/feature/tags/pages/TagDetailPage'
import { TagsPage } from '@/feature/tags/pages/TagsPage'
import { ErrorBoundary } from '@/shared/layout/ErrorBoundary'
import { NotFoundPage } from '@/shared/pages/NotFoundPage'

import './index.css'

const router = createBrowserRouter([
  {
    path: '/',
    element: <Navigate to="/chat" replace />,
  },
  {
    path: '/chat',
    element: <ChatLayout />,
    children: [
      {
        index: true,
        element: <ChatPage />,
      },
      {
        path: 'dashboard',
        element: <DashboardPage />,
      },
    ],
  },
  {
    path: '/projects',
    element: <ChatLayout />,
    children: [
      {
        index: true,
        element: <ProjectsPage />,
      },
      {
        path: ':projectId',
        element: <ProjectsDetailPage />,
      },
    ],
  },
  {
    path: '/tags',
    element: <ChatLayout />,
    children: [
      {
        index: true,
        element: <TagsPage />,
      },
      {
        path: ':tagId',
        element: <TagDetailPage />,
      },
    ],
  },
  {
    path: '*',
    element: <NotFoundPage />,
  },
])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorBoundary>
      <RouterProvider router={router} />
    </ErrorBoundary>
  </StrictMode>,
)
