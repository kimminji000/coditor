import React from 'react'
import { motion } from 'framer-motion'
import { FiSearch, FiEye, FiCpu, FiArrowRight } from 'react-icons/fi'

export const WorkflowSection: React.FC = () => {
  const steps = [
    {
      id: 1,
      number: '01',
      icon: FiSearch,
      title: '검색',
      subtitle: 'Search',
      description: '키워드나 아이디어를 입력하세요',
      detail: '관심 있는 프로젝트 주제나 기술 스택을 검색창에 입력합니다.',
      visual: '🔍',
    },
    {
      id: 2,
      number: '02',
      icon: FiEye,
      title: '탐색',
      subtitle: 'Explore',
      description: '유사 프로젝트를 발견하고 비교하세요',
      detail: 'AI가 추천하는 유사 프로젝트들을 카드 형태로 확인하고 상세 비교합니다.',
      visual: '🔎',
    },
    {
      id: 3,
      number: '03',
      icon: FiCpu,
      title: '분석',
      subtitle: 'Analyze',
      description: 'AI가 차별화 전략을 제안합니다',
      detail: 'LLM이 유사 프로젝트 대비 개선 포인트와 차별화 방법을 실시간으로 제공합니다.',
      visual: '🤖',
    },
  ]

  return (
    <section className="relative min-h-screen flex items-center justify-center px-8 md:px-16 lg:px-24 bg-white dark:bg-background-dark">
      {/* Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-secondary-400/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-purple-400/10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <span className="inline-flex items-center rounded-full border border-secondary-400/40 bg-secondary-100/60 dark:bg-secondary-900/30 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-secondary-700 dark:text-secondary-200 mb-6">
            사용 흐름
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-gray-900 dark:text-text-dark-primary mb-6">
            <span className="text-secondary-600 dark:text-secondary-300">3단계</span>로 시작하는{' '}
            <br className="hidden md:block" />
            프로젝트 준비
          </h2>
          <p className="text-lg text-gray-600 dark:text-text-dark-secondary max-w-3xl mx-auto">
            복잡한 과정 없이, 간단한 3단계로 AI 기반 프로젝트 분석을 시작하세요.
          </p>
        </motion.div>

        {/* Workflow Steps */}
        <div className="relative">
          {/* Connection Line */}
          <div className="hidden md:block absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-primary-300 via-secondary-300 to-accent-300 -translate-y-1/2 opacity-30" />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
            {steps.map((step, index) => {
              const Icon = step.icon

              return (
                <motion.div
                  key={step.id}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  viewport={{ once: true }}
                  className="relative"
                >
                  {/* Step Card */}
                  <div className="group relative rounded-3xl border border-secondary-300/30 dark:border-border-dark bg-white dark:bg-background-dark-card p-8 shadow-elevated-light dark:shadow-elevated-dark hover:-translate-y-2 hover:shadow-glow-primary transition-all duration-300">
                    {/* Number Badge */}
                    <div className="absolute -top-4 -left-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-500 to-secondary-500 text-white font-bold text-lg shadow-glow-primary">
                      {step.number}
                    </div>

                    {/* Icon + Visual */}
                    <div className="flex items-center justify-between mb-6">
                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-secondary-100 dark:bg-secondary-900/40 text-secondary-600 dark:text-secondary-200">
                        <Icon className="h-7 w-7" />
                      </div>
                      <span className="text-4xl opacity-50 group-hover:scale-110 transition-transform duration-300">
                        {step.visual}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-text-dark-primary mb-2">
                      {step.title}
                    </h3>
                    <p className="text-xs font-semibold uppercase tracking-wider text-secondary-600 dark:text-secondary-300 mb-4">
                      {step.subtitle}
                    </p>

                    {/* Description */}
                    <p className="text-sm font-medium text-gray-800 dark:text-text-dark-primary mb-4">
                      {step.description}
                    </p>

                    {/* Detail */}
                    <p className="text-xs text-gray-600 dark:text-text-dark-secondary leading-relaxed">
                      {step.detail}
                    </p>

                    {/* Simulation Box */}
                    <div className="mt-6 h-24 rounded-xl bg-gray-50 dark:bg-background-dark-elevated border border-gray-200 dark:border-border-dark overflow-hidden relative">
                      <div className="absolute inset-0 flex items-center justify-center text-gray-400 dark:text-gray-600 text-xs">
                        {step.title} UI 시뮬레이션
                      </div>
                      {/* Shimmer */}
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                    </div>
                  </div>

                  {/* Arrow (between cards, desktop only) */}
                  {index < steps.length - 1 && (
                    <div className="hidden md:flex absolute top-1/2 -right-6 -translate-y-1/2 z-20">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-secondary-500 text-white shadow-lg">
                        <FiArrowRight className="h-6 w-6" />
                      </div>
                    </div>
                  )}
                </motion.div>
              )
            })}
          </div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <p className="text-base text-gray-600 dark:text-text-dark-secondary mb-4">
            지금 바로 체험해보세요
          </p>
          <button
            onClick={() => {
              window.scrollTo({
                top: window.innerHeight * 5,
                behavior: 'smooth',
              })
            }}
            className="inline-flex items-center gap-2 text-primary-600 dark:text-primary-300 font-semibold hover:gap-3 transition-all duration-300"
          >
            인터랙티브 데모로 이동
            <FiArrowRight className="h-5 w-5" />
          </button>
        </motion.div>
      </div>
    </section>
  )
}
