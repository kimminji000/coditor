import React from 'react'
import { motion } from 'framer-motion'
import { FiArchive, FiTarget, FiMessageCircle, FiBarChart2 } from 'react-icons/fi'

export const FeaturesSection: React.FC = () => {
  const features = [
    {
      id: 1,
      icon: FiArchive,
      title: '프로젝트 아카이브',
      description: '13기까지 수상작 포함 전체 SSAFY 프로젝트를 구조화된 카드로 정리',
      visual: '🗂️',
      gradient: 'from-primary-500 to-primary-600',
      borderColor: 'border-primary-400/30',
    },
    {
      id: 2,
      icon: FiTarget,
      title: 'AI 유사도 매칭',
      description: '내 아이디어와 비슷한 프로젝트를 자동으로 탐색하고 유사도 분석',
      visual: '🎯',
      gradient: 'from-secondary-500 to-secondary-600',
      borderColor: 'border-secondary-400/30',
    },
    {
      id: 3,
      icon: FiMessageCircle,
      title: '실시간 AI 피드백',
      description: '차별화 포인트와 개선 방향을 실시간으로 제안하는 AI 코치',
      visual: '💬',
      gradient: 'from-accent-500 to-accent-600',
      borderColor: 'border-accent-400/30',
    },
    {
      id: 4,
      icon: FiBarChart2,
      title: '데이터 인사이트',
      description: '인기 도메인, 기술 트렌드, 수상 패턴을 한눈에 시각화',
      visual: '📊',
      gradient: 'from-yellow-500 to-yellow-600',
      borderColor: 'border-yellow-400/30',
    },
  ]

  return (
    <section className="relative min-h-screen flex items-center justify-center px-8 md:px-16 lg:px-24 bg-gradient-to-br from-gray-50 via-blue-50/30 to-purple-50/20 dark:from-background-dark dark:via-background-dark-elevated dark:to-background-dark">
      {/* Decorative Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#8882_1px,transparent_1px),linear-gradient(to_bottom,#8882_1px,transparent_1px)] bg-[size:64px_64px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center rounded-full border border-primary-400/40 bg-primary-100/60 dark:bg-primary-900/30 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-primary-700 dark:text-primary-200 mb-6">
            핵심 기능
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-gray-900 dark:text-text-dark-primary mb-6">
            프로젝트 성공을 위한{' '}
            <span className="text-primary-600 dark:text-primary-300">4가지 도구</span>
          </h2>
          <p className="text-lg text-gray-600 dark:text-text-dark-secondary max-w-3xl mx-auto">
            아이디어 발굴부터 차별화 전략까지, 모든 단계를 지원합니다.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon

            return (
              <motion.div
                key={feature.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -8 }}
                className={`group relative overflow-hidden rounded-3xl border ${feature.borderColor} bg-white/90 dark:bg-background-dark-card/90 backdrop-blur-sm p-10 shadow-elevated-light dark:shadow-elevated-dark hover:shadow-glow-primary transition-all duration-300`}
              >
                {/* Background Gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />

                {/* Icon Container */}
                <div className="relative mb-6 flex items-center justify-between">
                  <div className={`flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${feature.gradient} shadow-lg`}>
                    <Icon className="h-8 w-8 text-white" />
                  </div>
                  <span className="text-5xl opacity-20 group-hover:opacity-30 transition-opacity duration-300">
                    {feature.visual}
                  </span>
                </div>

                {/* Title */}
                <h3 className="relative text-2xl font-bold text-gray-900 dark:text-text-dark-primary mb-4 group-hover:text-primary-600 dark:group-hover:text-primary-300 transition-colors duration-300">
                  {feature.title}
                </h3>

                {/* Description */}
                <p className="relative text-base text-gray-600 dark:text-text-dark-secondary leading-relaxed">
                  {feature.description}
                </p>

                {/* Preview Box (Placeholder) */}
                <div className="relative mt-6 h-32 rounded-xl bg-gray-100 dark:bg-background-dark-elevated border border-gray-200 dark:border-border-dark overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center text-gray-400 dark:text-gray-600 text-sm">
                    미리보기 영역
                  </div>
                  {/* Shimmer Effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                </div>

                {/* Bottom Border */}
                <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${feature.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
