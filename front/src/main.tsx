import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'

import { App } from '@/App'
import { AIFeedbackPage } from '@/feature/ai-feedback/pages/AIFeedbackPage'
import { FeedbackDetailPage } from '@/feature/ai-feedback/pages/FeedbackDetailPage'
import { ExplorePage } from '@/feature/explore/pages/ExplorePage'
import { ProjectDetailPage } from '@/feature/explore/pages/ProjectDetailPage'
import { LandingPage } from '@/feature/home/pages/LandingPage'
import { ProfilePage } from '@/feature/profile/pages/ProfilePage'
import { TagDetailPage } from '@/feature/tag/pages/TagDetailPage'
import { TagsPage } from '@/feature/tag/pages/TagsPage'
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
        element: <LandingPage />,
      },
      {
        path: 'explore',
        element: <ExplorePage />,
      },
      {
        path: 'explore/:projectId',
        element: <ProjectDetailPage />,
      },
      {
        path: 'tags',
        element: <TagsPage />,
      },
      {
        path: 'tags/:tagId',
        element: <TagDetailPage />,
      },
      {
        path: 'ai-feedback',
        element: <AIFeedbackPage />,
      },
      {
        path: 'ai-feedback/:feedbackId',
        element: <FeedbackDetailPage />,
      },
      {
        path: 'profile',
        element: <ProfilePage />,
      },
      {
        path: '*',
        element: <NotFoundPage />,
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
