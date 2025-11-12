import { motion } from 'framer-motion'
import React from 'react'
import { FiArrowRight, FiGithub, FiBook, FiTrendingUp } from 'react-icons/fi'
import { Link } from 'react-router-dom'

export const HeroSection: React.FC = () => {
  const highlights = [
    {
      id: 1,
      icon: FiBook,
      label: 'TIL 자동화',
      description: '코드에서 자동으로 추출되는 학습 기록',
    },
    {
      id: 2,
      icon: FiTrendingUp,
      label: 'JIT 학습 튜터',
      description: '그 자리에서 배우는 실시간 기술 가이드',
    },
    {
      id: 3,
      icon: FiGithub,
      label: 'GitHub 아카이빙',
      description: '자동으로 기록되는 성장의 여정',
    },
  ]

  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 md:px-12 lg:px-16 bg-white">
      <div className="relative z-10 max-w-7xl mx-auto text-center w-full py-20">
        {/* Service Name */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.05 }}
          className="mb-8"
        >
          <h1
            className="text-3xl md:text-4xl font-bold"
            style={{ color: '#296CF2' }}
          >
            SSArchive
          </h1>
        </motion.div>

        {/* Main Headline - Vercel Style */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold tracking-tight mb-8"
          style={{ color: '#253140' }}
        >
          개발의 하루가
          <br />
          당신의 <span style={{ color: '#296CF2' }}>성장</span>이 되는 곳
        </motion.h2>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg md:text-xl lg:text-2xl mb-12 max-w-3xl mx-auto"
          style={{ color: '#253140', opacity: 0.7 }}
        >
          매일의 코드가 쌓여 만드는 당신만의 개발 아카이브
        </motion.p>

        {/* CTA Button - Vercel Style */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex justify-center items-center mb-20"
        >
          <Link
            to="/auth"
            className="inline-flex items-center justify-center gap-3 rounded-lg px-10 py-5 text-lg font-semibold text-white transition-all duration-200 hover:scale-105 shadow-lg"
            style={{ backgroundColor: '#296CF2' }}
          >
            <FiGithub className="h-6 w-6" />
            GitHub 연동 시작하기
            <FiArrowRight className="h-5 w-5" />
          </Link>
        </motion.div>

        {/* Highlight Cards - Simplified Vercel Style */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto"
        >
          {highlights.map((highlight, index) => {
            const Icon = highlight.icon
            return (
              <motion.div
                key={highlight.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                className="rounded-2xl border p-8 text-left transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                style={{
                  borderColor: '#F2F2F2',
                  backgroundColor: '#FAFAFA',
                }}
              >
                <div
                  className="inline-flex h-12 w-12 items-center justify-center rounded-xl mb-4"
                  style={{ backgroundColor: '#296CF2', color: 'white' }}
                >
                  <Icon className="h-6 w-6" />
                </div>
                <h3
                  className="text-lg font-bold mb-2"
                  style={{ color: '#253140' }}
                >
                  {highlight.label}
                </h3>
                <p
                  className="text-sm"
                  style={{ color: '#253140', opacity: 0.7 }}
                >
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
