import React from 'react'

import { GitHubConnectCard } from '../components/GitHubConnectCard'
import { useGitHubAuth } from '../hooks/useGitHubAuth'

export const AuthPage: React.FC = () => {
  const { isLoading, error, handleGitHubLogin } = useGitHubAuth()

  return (
    <section
      className="relative min-h-screen flex items-center justify-center px-6 md:px-12 lg:px-16 py-24"
      style={{ backgroundColor: '#F2F2F2' }}
    >
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-10 blur-3xl"
          style={{ backgroundColor: '#296CF2' }}
        />
        <div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full opacity-10 blur-3xl"
          style={{ backgroundColor: '#296CF2' }}
        />
      </div>

      {/* Main Content */}
      <div className="relative z-10 w-full">
        <GitHubConnectCard
          onConnect={handleGitHubLogin}
          isLoading={isLoading}
          error={error}
        />
      </div>
    </section>
  )
}
