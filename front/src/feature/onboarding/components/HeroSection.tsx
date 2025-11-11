import React from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { FiArrowRight, FiArchive, FiCpu, FiZap } from 'react-icons/fi'

export const HeroSection: React.FC = () => {
  const highlights = [
    {
      id: 1,
      icon: FiArchive,
      label: '프로젝트 아카이브',
      description: '13기까지의 모든 SSAFY 프로젝트 데이터베이스',
    },
    {
      id: 2,
      icon: FiCpu,
      label: 'AI 분석 & 피드백',
      description: 'LLM 기반 유사도 분석과 차별화 전략 제안',
    },
    {
      id: 3,
      icon: FiZap,
      label: '아이디어 탐색',
      description: '수상작 트렌드와 인기 기술 스택 인사이트',
    },
  ]

  return (
    <section className="relative min-h-screen flex items-center justify-center px-8 md:px-16 lg:px-24">
      {/* Gradient Background Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-500/10 via-secondary-300/10 to-accent-400/10 pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="inline-flex items-center gap-2 rounded-full border border-primary-400/40 bg-white/80 dark:bg-background-dark-card/70 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-primary-600 dark:text-primary-300 shadow-glass-light dark:shadow-glass-dark mb-8"
        >
          AI 기반 프로젝트 아이디어 플랫폼
        </motion.div>

        {/* Main Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-4xl md:text-5xl lg:text-7xl font-extrabold tracking-tight text-gray-900 dark:text-text-dark-primary mb-6"
        >
          SSArchive로 <br className="hidden sm:block" />
          <span className="text-primary-600 dark:text-primary-300">아이디어</span>
          를 <br className="sm:hidden" />
          <span className="text-secondary-600 dark:text-secondary-300">
            프로젝트로
          </span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-lg md:text-xl text-gray-600 dark:text-text-dark-secondary max-w-3xl mx-auto mb-12"
        >
          SSAFY 학생을 위한 AI 기반 프로젝트 아이디어 플랫폼.
          <br />
          아이디어 탐색부터 차별화 전략까지, 모든 과정을 한 곳에서.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16"
        >
          <Link
            to="/chat"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-primary px-8 py-4 text-base font-semibold text-white shadow-glow-primary transition-all duration-300 hover:scale-105 hover:shadow-elevated-light focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-400/80"
          >
            시작하기
            <FiArrowRight className="h-5 w-5" />
          </Link>
          <button
            onClick={() => {
              window.scrollTo({
                top: window.innerHeight,
                behavior: 'smooth',
              })
            }}
            className="inline-flex items-center gap-2 rounded-xl border border-secondary-300/70 bg-white/80 dark:border-border-dark dark:bg-background-dark-card/70 px-8 py-4 text-base font-semibold text-gray-800 dark:text-text-dark-primary transition-all duration-300 hover:scale-105 hover:border-secondary-400 dark:hover:border-secondary-300"
          >
            더 알아보기
          </button>
        </motion.div>

        {/* Highlight Cards */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto"
        >
          {highlights.map((highlight, index) => {
            const Icon = highlight.icon
            return (
              <motion.div
                key={highlight.id}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
                className="glass-card rounded-2xl border border-primary-400/20 dark:border-secondary-300/20 p-6 shadow-elevated-light dark:shadow-elevated-dark text-left hover:-translate-y-1 transition-transform duration-300"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-100 dark:bg-primary-900/40 text-primary-600 dark:text-primary-200">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="text-sm font-semibold uppercase tracking-wide text-primary-600 dark:text-primary-300">
                    {highlight.label}
                  </span>
                </div>
                <p className="text-sm font-medium text-gray-700 dark:text-text-dark-secondary">
                  {highlight.description}
                </p>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
