import React from 'react'
import { Github, Brain, TrendingUp, CheckCircle, Database, Sparkles } from 'lucide-react'
import { cn } from '@utils/cn'

/**
 * Illustration component props
 */
interface IllustrationProps {
  className?: string
}

/**
 * GitHub Integration Illustration
 */
export const GithubIntegrationIllustration: React.FC<IllustrationProps> = ({ className }) => {
  return (
    <div className={cn('relative w-64 h-64 flex items-center justify-center', className)}>
      {/* Background circle */}
      <div className="absolute inset-0 bg-primary-100 dark:bg-primary-900/20 rounded-full opacity-50 animate-pulse" />
      
      {/* Main GitHub icon */}
      <div className="relative z-10 flex items-center justify-center">
        <Github className="h-32 w-32 text-primary-600 dark:text-primary-400" strokeWidth={1.5} />
      </div>
      
      {/* Floating elements */}
      <Database className="absolute top-8 right-8 h-12 w-12 text-primary-500 animate-bounce" style={{ animationDelay: '0.2s' }} />
      <CheckCircle className="absolute bottom-12 left-8 h-10 w-10 text-success-500 animate-bounce" style={{ animationDelay: '0.4s' }} />
    </div>
  )
}

/**
 * AI Analysis Illustration
 */
export const AIAnalysisIllustration: React.FC<IllustrationProps> = ({ className }) => {
  return (
    <div className={cn('relative w-64 h-64 flex items-center justify-center', className)}>
      {/* Background circle */}
      <div className="absolute inset-0 bg-secondary-100 dark:bg-secondary-900/20 rounded-full opacity-50 animate-pulse" />
      
      {/* Main Brain icon */}
      <div className="relative z-10 flex items-center justify-center">
        <Brain className="h-32 w-32 text-secondary-600 dark:text-secondary-400" strokeWidth={1.5} />
      </div>
      
      {/* Floating sparkles */}
      <Sparkles className="absolute top-4 right-12 h-10 w-10 text-secondary-500 animate-pulse" style={{ animationDelay: '0s' }} />
      <Sparkles className="absolute bottom-8 left-12 h-8 w-8 text-secondary-400 animate-pulse" style={{ animationDelay: '0.3s' }} />
      <Sparkles className="absolute top-16 left-4 h-6 w-6 text-secondary-300 animate-pulse" style={{ animationDelay: '0.6s' }} />
    </div>
  )
}

/**
 * Growth Chart Illustration
 */
export const GrowthChartIllustration: React.FC<IllustrationProps> = ({ className }) => {
  return (
    <div className={cn('relative w-64 h-64 flex items-center justify-center', className)}>
      {/* Background circle */}
      <div className="absolute inset-0 bg-success-100 dark:bg-success-900/20 rounded-full opacity-50 animate-pulse" />
      
      {/* Main TrendingUp icon */}
      <div className="relative z-10 flex items-center justify-center">
        <TrendingUp className="h-32 w-32 text-success-600 dark:text-success-400" strokeWidth={1.5} />
      </div>
      
      {/* Floating elements */}
      <div className="absolute bottom-16 right-16 flex flex-col gap-1">
        <div className="h-8 w-2 bg-success-400 rounded animate-pulse" style={{ animationDelay: '0s' }} />
        <div className="h-12 w-2 bg-success-500 rounded animate-pulse" style={{ animationDelay: '0.2s' }} />
        <div className="h-16 w-2 bg-success-600 rounded animate-pulse" style={{ animationDelay: '0.4s' }} />
      </div>
    </div>
  )
}

/**
 * Get illustration component by name
 */
export const getIllustration = (name: string): React.FC<IllustrationProps> => {
  switch (name) {
    case 'github-integration':
      return GithubIntegrationIllustration
    case 'ai-analysis':
      return AIAnalysisIllustration
    case 'growth-chart':
      return GrowthChartIllustration
    default:
      return GithubIntegrationIllustration
  }
}
