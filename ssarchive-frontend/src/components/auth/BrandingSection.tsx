import React from 'react'
import { motion } from 'framer-motion'
import { Github, TrendingUp, BarChart3 } from 'lucide-react'
import { Typography } from '@components/common'
import { cn } from '@utils/cn'

/**
 * BrandingSection Component
 * Left side branding area for auth pages
 */
export const BrandingSection: React.FC = () => {
  return (
    <div
      className={cn(
        'relative hidden lg:flex',
        'w-full lg:w-2/5',
        'bg-gradient-to-br from-blue-600 via-blue-700 to-purple-700',
        'dark:from-blue-800 dark:via-blue-900 dark:to-purple-900'
      )}
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>

      {/* Content */}
      <div className="relative flex flex-col justify-center items-center w-full px-12 py-16 text-white">
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 bg-white/10 rounded-xl backdrop-blur-sm">
              <Github className="w-10 h-10" />
            </div>
            <Typography variant="display" className="text-white text-4xl">
              SSArchive
            </Typography>
          </div>
        </motion.div>

        {/* Tagline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-center mb-12"
        >
          <Typography variant="h3" className="text-white mb-3">
            SSAFY 프로젝트 아카이빙의
            <br />
            새로운 기준
          </Typography>
          <Typography variant="bodyLarge" className="text-white/80">
            GitHub 프로젝트를 자동으로 분석하고
            <br />
            AI 기반 성장 리포트를 제공합니다
          </Typography>
        </motion.div>

        {/* Features */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="space-y-4 w-full max-w-md"
        >
          {[
            {
              icon: Github,
              title: 'GitHub 자동 연동',
              description: '프로젝트를 자동으로 수집하고 분석합니다',
            },
            {
              icon: TrendingUp,
              title: 'AI 기반 분석',
              description: '코드 품질과 기술 스택을 평가합니다',
            },
            {
              icon: BarChart3,
              title: '성장 리포트',
              description: '데이터로 확인하는 나의 기술 성장',
            },
          ].map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: 0.6 + index * 0.1 }}
              className={cn(
                'flex items-start gap-4 p-4',
                'bg-white/10 rounded-lg backdrop-blur-sm',
                'border border-white/20'
              )}
            >
              <div className="p-2 bg-white/20 rounded-lg">
                <feature.icon className="w-6 h-6" />
              </div>
              <div className="flex-1">
                <Typography variant="h6" className="text-white mb-1">
                  {feature.title}
                </Typography>
                <Typography variant="bodySmall" className="text-white/70">
                  {feature.description}
                </Typography>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  )
}

export default BrandingSection
