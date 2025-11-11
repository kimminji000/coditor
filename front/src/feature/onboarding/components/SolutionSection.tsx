import React from 'react'
import { motion } from 'framer-motion'
import { FiMessageSquare, FiArrowRight } from 'react-icons/fi'

export const SolutionSection: React.FC = () => {
  const solutions = [
    {
      id: 1,
      title: '프로젝트 데이터베이스',
      description: '13기까지의 모든 SSAFY 프로젝트를 구조화된 형태로 제공합니다.',
    },
    {
      id: 2,
      title: '유사도 분석',
      description: 'AI가 자동으로 비슷한 프로젝트를 찾아내고 유사도를 분석합니다.',
    },
    {
      id: 3,
      title: '차별화 제안',
      description: 'LLM이 경쟁 프로젝트 대비 개선 포인트를 제시합니다.',
    },
  ]

  return (
    <section
      className="relative min-h-screen flex items-center justify-center px-6 md:px-12 lg:px-16 py-24"
      style={{ backgroundColor: '#F2F2F2' }}
    >
      <div className="relative z-10 max-w-7xl mx-auto w-full">
        {/* Solution Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
          {solutions.map((solution, index) => (
              <motion.div
                key={solution.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group relative overflow-hidden rounded-2xl bg-white p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                {/* Title */}
                <h3
                  className="text-2xl font-bold mb-4"
                  style={{ color: '#253140' }}
                >
                  {solution.title}
                </h3>

                {/* Description */}
                <p
                  className="text-base mb-6 leading-relaxed"
                  style={{ color: '#253140', opacity: 0.7 }}
                >
                  {solution.description}
                </p>

                {/* Arrow Link */}
                <div
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full transition-all duration-300 group-hover:scale-110"
                  style={{ backgroundColor: '#F2F2F2' }}
                >
                  <FiArrowRight className="h-5 w-5" style={{ color: '#253140' }} />
                </div>
              </motion.div>
          ))}
        </div>

        {/* Big Feature Section - Vercel Style */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="rounded-3xl bg-white p-12 md:p-16"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left: Visual Placeholder */}
            <div
              className="rounded-2xl flex items-center justify-center p-12"
              style={{ backgroundColor: '#F2F2F2', minHeight: '400px' }}
            >
              <div className="text-center">
                <div
                  className="inline-flex h-20 w-20 items-center justify-center rounded-2xl mb-6"
                  style={{ backgroundColor: '#296CF2' }}
                >
                  <FiMessageSquare className="h-10 w-10 text-white" />
                </div>
                <p
                  className="text-lg font-semibold"
                  style={{ color: '#253140', opacity: 0.5 }}
                >
                  AI 기반 프로젝트 분석
                </p>
              </div>
            </div>

            {/* Right: Content */}
            <div>
              <div
                className="inline-block rounded-lg px-3 py-1 text-xs font-semibold uppercase tracking-wider mb-4"
                style={{ backgroundColor: '#296CF2', color: 'white' }}
              >
                AI-Powered Analysis
              </div>
              <h2
                className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 leading-tight"
                style={{ color: '#253140' }}
              >
                아이디어에서 실행까지,{' '}
                <span style={{ color: '#296CF2' }}>
                  AI가 함께합니다
                </span>
              </h2>
              <p
                className="text-lg leading-relaxed"
                style={{ color: '#253140', opacity: 0.7 }}
              >
                SSArchive는 과거 프로젝트 데이터를 학습한 AI를 통해
                여러분의 아이디어를 분석하고, 유사 프로젝트를 찾아내며,
                차별화 전략을 자동으로 제안합니다. 더 이상 막막하게
                시작할 필요가 없습니다.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
