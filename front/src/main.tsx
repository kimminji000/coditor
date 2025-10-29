import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider, Navigate } from 'react-router-dom'
import './index.css'

import { App } from '@/App'
import { ExplorePage } from '@/feature/explore/pages/ExplorePage'
import { ProjectDetailPage } from '@/feature/explore/pages/ProjectDetailPage'
import { ErrorBoundary } from '@/shared/layout/ErrorBoundary'

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      {
        index: true,
        element: <Navigate to="/explore" replace />,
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
        path: '*',
        element: <div>Not Found</div>,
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
