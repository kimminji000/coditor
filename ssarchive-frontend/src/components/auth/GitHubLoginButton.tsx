import React, { useState } from 'react'
import { Github } from 'lucide-react'
import { Button, Spinner } from '@components/common'
import { cn } from '@utils/cn'

/**
 * GitHubLoginButton Component Props
 */
export interface GitHubLoginButtonProps {
  /**
   * Additional CSS classes
   */
  className?: string

  /**
   * Optional onClick handler (overrides default behavior)
   */
  onClick?: () => void
}

/**
 * GitHubLoginButton Component
 * OAuth login button for GitHub authentication
 */
export const GitHubLoginButton: React.FC<GitHubLoginButtonProps> = ({
  className,
  onClick,
}) => {
  const [isLoading, setIsLoading] = useState(false)

  const handleGitHubLogin = () => {
    if (onClick) {
      onClick()
      return
    }

    setIsLoading(true)

    // Get GitHub OAuth configuration from environment variables
    const clientId = import.meta.env.VITE_GITHUB_CLIENT_ID || 'demo_client_id'
    const redirectUri = `${window.location.origin}/auth/callback`
    const scope = 'read:user,repo'

    // Construct GitHub OAuth URL
    const githubAuthUrl = new URL('https://github.com/login/oauth/authorize')
    githubAuthUrl.searchParams.append('client_id', clientId)
    githubAuthUrl.searchParams.append('redirect_uri', redirectUri)
    githubAuthUrl.searchParams.append('scope', scope)
    githubAuthUrl.searchParams.append('state', Date.now().toString())

    // Redirect to GitHub OAuth
    window.location.href = githubAuthUrl.toString()
  }

  return (
    <Button
      variant="outline"
      size="lg"
      onClick={handleGitHubLogin}
      disabled={isLoading}
      className={cn(
        'w-full h-12',
        'bg-[#24292e] hover:bg-[#2f363d]',
        'text-white border-[#24292e]',
        'dark:bg-[#24292e] dark:hover:bg-[#2f363d]',
        'dark:border-[#24292e]',
        'transition-colors',
        className
      )}
    >
      {isLoading ? (
        <>
          <Spinner size="sm" className="mr-2 text-white" />
          GitHub로 로그인 중...
        </>
      ) : (
        <>
          <Github className="w-5 h-5 mr-2" />
          GitHub로 로그인
        </>
      )}
    </Button>
  )
}

export default GitHubLoginButton
