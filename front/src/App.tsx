import React from 'react'
import { Outlet } from 'react-router-dom'

import { ScrollRestorationHandler } from '@/shared/layout/ScrollRestorationHandler'

export const App: React.FC = () => {
  return (
    <>
      <ScrollRestorationHandler />
      <Outlet />
    </>
  )
}
