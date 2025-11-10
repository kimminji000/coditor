import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'

import { App } from '@/App'
import { ArchivePage } from '@/feature/archive/pages/ArchivePage'
import { ArchiveProjectDetailPage } from '@/feature/archive/pages/ArchiveProjectDetailPage'
import { ChatPage } from '@/feature/chat/pages/ChatPage'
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
        element: <ArchivePage />,
      },
      {
        path: 'archive',
        element: <ArchivePage />,
      },
      {
        path: 'archive/:projectId',
        element: <ArchiveProjectDetailPage />,
      },
      {
        path: '*',
        element: <NotFoundPage />,
      },
    ],
  },
  {
    path: '/chat',
    element: <ChatPage />,
  },
])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorBoundary>
      <RouterProvider router={router} />
    </ErrorBoundary>
  </StrictMode>,
)
