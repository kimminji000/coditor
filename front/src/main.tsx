import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider, Navigate } from 'react-router-dom'
import './index.css'

import { App } from '@/App'
import { RegistrationPage } from '@/feature/registration/pages/RegistrationPage'
import { ErrorBoundary } from '@/components/layout/ErrorBoundary'

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      {
        index: true,
        element: <Navigate to="/registration" replace />,
      },
      {
        path: 'registration',
        element: <RegistrationPage />,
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
