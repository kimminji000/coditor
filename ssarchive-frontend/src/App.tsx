import { useEffect } from 'react'
import { BrowserRouter } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { AppRoutes } from './routes'
import { initStores, setupStoreConnections } from './stores'
import { useSettingsStore } from './stores/settingsStore'

function App() {
  // Initialize stores on app mount
  useEffect(() => {
    initStores()
    setupStoreConnections()
  }, [])

  // Apply theme
  const settings = useSettingsStore((state) => state.settings)
  useEffect(() => {
    if (settings) {
      const isDark =
        settings.general.theme === 'dark' ||
        (settings.general.theme === 'system' &&
          window.matchMedia('(prefers-color-scheme: dark)').matches)

      if (isDark) {
        document.documentElement.classList.add('dark')
      } else {
        document.documentElement.classList.remove('dark')
      }
    }
  }, [settings])

  return (
    <BrowserRouter>
      <Toaster />
      <AppRoutes />
    </BrowserRouter>
  )
}

export default App
