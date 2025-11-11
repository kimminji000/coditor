import React from 'react'
import { motion } from 'framer-motion'
import { FiDatabase, FiSearch, FiMessageSquare, FiCheck } from 'react-icons/fi'

export const SolutionSection: React.FC = () => {
  const solutions = [
    {
      id: 1,
      icon: FiDatabase,
      title: '과거 프로젝트 검색',
      description: '13기까지의 모든 SSAFY 프로젝트를 구조화된 데이터베이스로 제공합니다.',
      features: ['수상작 포함', '태그 분류', '검색 필터'],
      color: 'primary',
    },
    {
      id: 2,
      icon: FiSearch,
      title: '유사도 분석',
      description: 'AI가 자동으로 비슷한 프로젝트를 찾아내고 유사도를 분석합니다.',
      features: ['자동 매칭', '유사도 점수', '비교 리포트'],
      color: 'secondary',
    },
    {
      id: 3,
      icon: FiMessageSquare,
      title: '차별화 제안',
      description: 'LLM이 경쟁 프로젝트 대비 개선 포인트와 차별화 전략을 제시합니다.',
      features: ['실시간 피드백', '개선 가이드', '트렌드 분석'],
      color: 'accent',
    },
  ]

  const colorMap = {
    primary: {
      bg: 'from-primary-500 to-primary-600',
      border: 'border-primary-400/30',
      text: 'text-primary-600 dark:text-primary-300',
      iconBg: 'bg-primary-100 dark:bg-primary-900/40',
      badgeBg: 'bg-primary-100 dark:bg-primary-900/30',
      badgeText: 'text-primary-700 dark:text-primary-200',
    },
    secondary: {
      bg: 'from-secondary-500 to-secondary-600',
      border: 'border-secondary-400/30',
      text: 'text-secondary-600 dark:text-secondary-300',
      iconBg: 'bg-secondary-100 dark:bg-secondary-900/40',
      badgeBg: 'bg-secondary-100 dark:bg-secondary-900/30',
      badgeText: 'text-secondary-700 dark:text-secondary-200',
    },
    accent: {
      bg: 'from-accent-500 to-accent-600',
      border: 'border-accent-400/30',
      text: 'text-accent-600 dark:text-accent-300',
      iconBg: 'bg-accent-100 dark:bg-accent-900/40',
      badgeBg: 'bg-accent-100 dark:bg-accent-900/30',
      badgeText: 'text-accent-700 dark:text-accent-200',
    },
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center px-8 md:px-16 lg:px-24 bg-background-light dark:bg-background-dark">
      {/* Decorative Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/3 -left-40 w-96 h-96 bg-primary-400/20 rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 -right-40 w-96 h-96 bg-accent-400/20 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center rounded-full border border-accent-400/40 bg-accent-100/60 dark:bg-accent-900/30 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-accent-700 dark:text-accent-200 mb-6">
            해결책
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-gray-900 dark:text-text-dark-primary mb-6">
            <span className="text-primary-600 dark:text-primary-300">SSArchive</span>가 해결합니다
          </h2>
          <p className="text-lg text-gray-600 dark:text-text-dark-secondary max-w-3xl mx-auto">
            AI와 데이터의 힘으로 프로젝트 준비 과정을 혁신합니다.
          </p>
        </motion.div>

        {/* Solution Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {solutions.map((solution, index) => {
            const Icon = solution.icon
            const colors = colorMap[solution.color as keyof typeof colorMap]

            return (
              <motion.div
                key={solution.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                viewport={{ once: true }}
                whileHover={{ y: -8, scale: 1.02 }}
                className={`group relative overflow-hidden rounded-3xl border ${colors.border} bg-white dark:bg-background-dark-card p-8 shadow-elevated-light dark:shadow-elevated-dark hover:shadow-glow-primary transition-all duration-300`}
              >
                {/* Icon */}
                <div className="mb-6">
                  <div className={`inline-flex h-14 w-14 items-center justify-center rounded-2xl ${colors.iconBg}`}>
                    <Icon className={`h-7 w-7 ${colors.text}`} />
                  </div>
                </div>

                {/* Title */}
                <h3 className={`text-2xl font-bold ${colors.text} mb-4`}>
                  {solution.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-gray-600 dark:text-text-dark-secondary leading-relaxed mb-6">
                  {solution.description}
                </p>

                {/* Features */}
                <ul className="space-y-3">
                  {solution.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-3">
                      <div className={`flex h-5 w-5 items-center justify-center rounded-full ${colors.badgeBg}`}>
                        <FiCheck className={`h-3 w-3 ${colors.badgeText}`} />
                      </div>
                      <span className="text-sm font-medium text-gray-700 dark:text-text-dark-secondary">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* Hover Gradient Overlay */}
                <div className={`absolute inset-0 bg-gradient-to-br ${colors.bg} opacity-0 group-hover:opacity-5 transition-opacity duration-300 pointer-events-none`} />
              </motion.div>
            )
          })}
        </div>

        {/* Before/After Comparison */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto"
        >
          {/* Before */}
          <div className="rounded-2xl border border-red-400/30 bg-red-50/50 dark:bg-red-900/10 p-8">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-2xl">😰</span>
              <h4 className="text-lg font-bold text-red-700 dark:text-red-300">Before</h4>
            </div>
            <ul className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
              <li>• 프로젝트 검색 시간: 3시간+</li>
              <li>• 유사도 판단: 주관적</li>
              <li>• 차별화 전략: 막막함</li>
            </ul>
          </div>

          {/* After */}
          <div className="rounded-2xl border border-accent-400/30 bg-accent-50/50 dark:bg-accent-900/10 p-8">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-2xl">🚀</span>
              <h4 className="text-lg font-bold text-accent-700 dark:text-accent-300">After</h4>
            </div>
            <ul className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
              <li>• 프로젝트 검색 시간: 10분</li>
              <li>• 유사도 판단: AI 자동 분석</li>
              <li>• 차별화 전략: 구체적 제안</li>
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
