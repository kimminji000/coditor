import React from 'react'
import { motion } from 'framer-motion'
import { FiAlertCircle, FiTarget, FiTrendingUp } from 'react-icons/fi'

export const ProblemSection: React.FC = () => {
  const problems = [
    {
      id: 1,
      icon: FiAlertCircle,
      title: '비슷한 프로젝트가\n이미 있을까?',
      description: '과거 프로젝트를 일일이 찾아보기 어렵고, 유사도를 판단하기 힘듭니다.',
      color: 'from-purple-500 to-purple-600',
    },
    {
      id: 2,
      icon: FiTarget,
      title: '어떻게\n차별화할 수 있을까?',
      description: '경쟁 프로젝트 대비 어떤 점을 개선하면 좋을지 막막합니다.',
      color: 'from-accent-500 to-accent-600',
    },
    {
      id: 3,
      icon: FiTrendingUp,
      title: '수상 프로젝트의\n공통점은?',
      description: '어떤 기술 스택과 도메인이 인기있는지 파악하기 어렵습니다.',
      color: 'from-yellow-500 to-yellow-600',
    },
  ]

  return (
    <section className="relative min-h-screen flex items-center justify-center px-8 md:px-16 lg:px-24 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 dark:from-background-dark dark:via-background-dark-elevated dark:to-background-dark">
      {/* Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary-500/10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto text-center">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <span className="inline-flex items-center rounded-full border border-red-400/40 bg-red-100/10 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-red-400 mb-6">
            문제 인식
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-6">
            프로젝트 준비,{' '}
            <span className="text-red-400">이런 고민</span> 있으셨나요?
          </h2>
          <p className="text-lg text-gray-400 max-w-3xl mx-auto">
            SSAFY 프로젝트를 준비하는 학생들이 공통적으로 겪는 어려움들입니다.
          </p>
        </motion.div>

        {/* Problem Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {problems.map((problem, index) => {
            const Icon = problem.icon
            return (
              <motion.div
                key={problem.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                viewport={{ once: true }}
                whileHover={{ y: -8 }}
                className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-sm p-8 shadow-elevated-dark hover:shadow-glow-primary transition-all duration-300"
              >
                {/* Gradient Background */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${problem.color} opacity-5 group-hover:opacity-10 transition-opacity duration-300`}
                />

                {/* Icon */}
                <div className="relative mb-6 flex justify-center">
                  <div className={`flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${problem.color} shadow-glow-accent`}>
                    <Icon className="h-8 w-8 text-white" />
                  </div>
                </div>

                {/* Title */}
                <h3 className="relative text-xl font-bold text-white mb-4 whitespace-pre-line leading-tight">
                  {problem.title}
                </h3>

                {/* Description */}
                <p className="relative text-sm text-gray-400 leading-relaxed">
                  {problem.description}
                </p>

                {/* Decorative Line */}
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </motion.div>
            )
          })}
        </div>

        {/* Bottom Text */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="mt-16 text-lg text-gray-500"
        >
          SSArchive는 이 모든 고민을 <span className="text-primary-400 font-semibold">AI로 해결</span>합니다.
        </motion.p>
      </div>
    </section>
  )
}
