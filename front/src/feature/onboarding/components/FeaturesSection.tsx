import React from 'react'
import { motion } from 'framer-motion'
import { FiGithub, FiCode, FiEye, FiLock, FiGlobe, FiZap } from 'react-icons/fi'

export const FeaturesSection: React.FC = () => {
  const features = [
    {
      icon: '🚀',
      text: 'AI 기반 자동 매칭',
    },
    {
      icon: '📊',
      text: '실시간 트렌드 분석',
    },
    {
      icon: '👁️',
      text: '전체 프로젝트 미리보기',
    },
    {
      icon: '🔒',
      text: '안전한 아이디어 보호',
    },
  ]

  const useCases = [
    {
      id: 1,
      icon: FiGithub,
      label: '과거 프로젝트',
      color: '#253140',
    },
    {
      id: 2,
      icon: FiCode,
      label: 'AI 분석',
      color: '#296CF2',
    },
    {
      id: 3,
      icon: FiEye,
      label: '유사도 검색',
      color: '#253140',
    },
    {
      id: 4,
      icon: FiLock,
      label: '차별화 전략',
      color: '#296CF2',
    },
    {
      id: 5,
      icon: FiGlobe,
      label: '트렌드 분석',
      color: '#253140',
    },
    {
      id: 6,
      icon: FiZap,
      label: '빠른 시작',
      color: '#296CF2',
    },
  ]

  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 md:px-12 lg:px-16 py-24 bg-white">
      <div className="relative z-10 max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Content */}
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold mb-8 leading-tight"
              style={{ color: '#253140' }}
            >
              프로젝트 준비를
              <br />
              <span style={{ color: '#296CF2' }}>몇 분 만에.</span>
            </motion.h2>

            {/* Features List */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-center gap-4"
                >
                  <span className="text-3xl">{feature.icon}</span>
                  <span
                    className="text-lg font-medium"
                    style={{ color: '#253140' }}
                  >
                    {feature.text}
                  </span>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Right: Use Cases Grid */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-6"
          >
            {useCases.map((useCase, index) => {
              const Icon = useCase.icon
              return (
                <motion.div
                  key={useCase.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                  viewport={{ once: true }}
                  className="group relative rounded-2xl p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                  style={{ backgroundColor: '#F2F2F2' }}
                >
                  <div
                    className="inline-flex h-12 w-12 items-center justify-center rounded-xl mb-4 transition-transform duration-300 group-hover:scale-110"
                    style={{ backgroundColor: useCase.color }}
                  >
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <h3
                    className="text-lg font-bold"
                    style={{ color: '#253140' }}
                  >
                    {useCase.label}
                  </h3>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
