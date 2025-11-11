import React from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { FiMessageCircle, FiArchive, FiTrendingUp, FiAward, FiDatabase } from 'react-icons/fi'

export const FinalCTASection: React.FC = () => {
  const stats = [
    {
      id: 1,
      icon: FiDatabase,
      value: '1,200+',
      label: '누적 프로젝트',
    },
    {
      id: 2,
      icon: FiAward,
      value: '13기',
      label: '수상작 포함',
    },
    {
      id: 3,
      icon: FiTrendingUp,
      value: 'AI',
      label: '분석 가능',
    },
  ]

  return (
    <section className="relative min-h-screen flex items-center justify-center px-8 md:px-16 lg:px-24 bg-gradient-to-br from-primary-500 via-secondary-400 to-accent-500">
      {/* Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.3),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,rgba(0,0,0,0.2),transparent_50%)]" />
        {/* Animated Dots Pattern */}
        <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(255,255,255,0.1)_1px,transparent_1px)] bg-[size:32px_32px] animate-pulse" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/10 backdrop-blur-sm px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white/90 mb-8"
        >
          시작하기
        </motion.div>

        {/* Main Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl lg:text-6xl font-extrabold tracking-tight text-white mb-6 leading-tight"
        >
          SSArchive와 함께
          <br />
          <span className="text-yellow-200">프로젝트를 시작</span>하세요
        </motion.h2>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="text-lg md:text-xl text-white/90 max-w-3xl mx-auto mb-12"
        >
          지금 바로 AI 코치와 대화를 시작하거나,
          <br className="hidden sm:block" />
          과거 프로젝트를 탐색해보세요.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16"
        >
          {/* Primary CTA */}
          <Link
            to="/chat"
            className="group relative inline-flex items-center gap-3 rounded-2xl bg-white px-10 py-5 text-lg font-bold text-primary-600 shadow-2xl hover:scale-105 hover:shadow-glow-accent transition-all duration-300 overflow-hidden"
          >
            {/* Shine Effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
            <FiMessageCircle className="h-6 w-6 relative z-10" />
            <span className="relative z-10">AI 채팅 시작하기</span>
          </Link>

          {/* Secondary CTA */}
          <Link
            to="/projects"
            className="group inline-flex items-center gap-3 rounded-2xl border-2 border-white/70 bg-white/10 backdrop-blur-sm px-10 py-5 text-lg font-bold text-white hover:bg-white/20 hover:scale-105 transition-all duration-300"
          >
            <FiArchive className="h-6 w-6 group-hover:rotate-12 transition-transform duration-300" />
            <span>프로젝트 둘러보기</span>
          </Link>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-4xl mx-auto"
        >
          {stats.map((stat, index) => {
            const Icon = stat.icon

            return (
              <motion.div
                key={stat.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                viewport={{ once: true }}
                className="group relative rounded-2xl border border-white/20 bg-white/10 backdrop-blur-sm p-6 hover:bg-white/15 transition-all duration-300"
              >
                {/* Icon */}
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-white/20 text-white mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Icon className="h-6 w-6" />
                </div>

                {/* Value */}
                <div className="text-3xl font-extrabold text-white mb-2">
                  {stat.value}
                </div>

                {/* Label */}
                <div className="text-sm font-medium text-white/80">
                  {stat.label}
                </div>
              </motion.div>
            )
          })}
        </motion.div>

        {/* Bottom Text */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          viewport={{ once: true }}
          className="mt-16 text-sm text-white/70"
        >
          SSAFY 학생을 위한 프로젝트 준비 플랫폼
        </motion.p>
      </div>
    </section>
  )
}
