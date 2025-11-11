import React from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { FiArrowRight, FiArchive, FiCpu, FiZap } from 'react-icons/fi'

export const HeroSection: React.FC = () => {
  const highlights = [
    {
      id: 1,
      icon: FiArchive,
      label: '프로젝트 데이터베이스',
      description: '13기까지의 모든 SSAFY 프로젝트',
    },
    {
      id: 2,
      icon: FiCpu,
      label: 'AI 분석',
      description: 'LLM 기반 유사도 분석',
    },
    {
      id: 3,
      icon: FiZap,
      label: '트렌드 인사이트',
      description: '수상작 분석과 기술 스택',
    },
  ]

  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 md:px-12 lg:px-16 bg-white">
      <div className="relative z-10 max-w-7xl mx-auto text-center w-full py-20">
        {/* Main Headline - Vercel Style */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold tracking-tight mb-8"
          style={{ color: '#253140' }}
        >
          SSAFY 프로젝트를
          <br />
          <span style={{ color: '#296CF2' }}>AI로 분석</span>하고
          <br />
          차별화하세요.
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg md:text-xl lg:text-2xl mb-12 max-w-3xl mx-auto"
          style={{ color: '#253140', opacity: 0.7 }}
        >
          SSArchive는 SSAFY 학생들을 위한 AI 기반 프로젝트 아이디어 플랫폼입니다.
          <br />
          아이디어 탐색부터 차별화 전략까지, 모든 과정을 한 곳에서.
        </motion.p>

        {/* CTA Buttons - Vercel Style */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-20"
        >
          <Link
            to="/chat"
            className="inline-flex items-center justify-center gap-2 rounded-lg px-8 py-4 text-base font-semibold text-white transition-all duration-200 hover:scale-105 shadow-lg"
            style={{ backgroundColor: '#296CF2' }}
          >
            AI 채팅 시작하기
            <FiArrowRight className="h-5 w-5" />
          </Link>
          <Link
            to="/projects"
            className="inline-flex items-center justify-center gap-2 rounded-lg border-2 px-8 py-4 text-base font-semibold transition-all duration-200 hover:scale-105"
            style={{
              borderColor: '#253140',
              color: '#253140',
              backgroundColor: 'transparent'
            }}
          >
            프로젝트 둘러보기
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
                  backgroundColor: '#FAFAFA'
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
