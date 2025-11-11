import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'

import { App } from '@/App'
import { AuthPage } from '@/feature/auth/pages/AuthPage'
import { AuthCallbackPage } from '@/feature/auth/pages/AuthCallbackPage'
import { ChatLayout } from '@/feature/chat/layout/ChatLayout'
import { ChatPage } from '@/feature/chat/pages/ChatPage'
import { DashboardPage } from '@/feature/chat/pages/DashboardPage'
import { OnboardingPage } from '@/feature/onboarding/pages/OnboardingPage'
import { ProjectsPage } from '@/feature/projects/pages/ProjectsPage'
import { TagsPage } from '@/feature/tags/pages/TagsPage'
import { ErrorBoundary } from '@/shared/layout/ErrorBoundary'
import { NotFoundPage } from '@/shared/pages/NotFoundPage'

import './index.css'

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      {
        index: true,
        element: <OnboardingPage />,
      },
      {
        path: 'auth',
        element: <AuthPage />,
      },
      {
        path: 'auth/callback',
        element: <AuthCallbackPage />,
      },
      {
        path: '*',
        element: <NotFoundPage />,
      },
    ],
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
    ],
  },
])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorBoundary>
      <RouterProvider router={router} />
    </ErrorBoundary>
  </StrictMode>,
)
