import { motion } from 'framer-motion'
import React from 'react'
import {
  FiCalendar,
  FiBook,
  FiGithub,
  FiUser,
  FiTrendingUp,
  FiTarget,
} from 'react-icons/fi'

export const ValueSection: React.FC = () => {
  const values = [
    {
      icon: '📅',
      text: '매일 꾸준히, 자동으로 기록됩니다',
    },
    {
      icon: '⚡',
      text: '막힐 때마다 AI가 바로 가르쳐줍니다',
    },
    {
      icon: '📦',
      text: '나만의 성장 스토리가 쌓입니다',
    },
    {
      icon: '🎯',
      text: '내 속도로, 부담 없이 성장하세요',
    },
  ]

  const valueCards = [
    {
      id: 1,
      icon: FiCalendar,
      label: '일관된 기록',
      color: '#253140',
    },
    {
      id: 2,
      icon: FiBook,
      label: 'TIL 자동화',
      color: '#296CF2',
    },
    {
      id: 3,
      icon: FiTrendingUp,
      label: '성장 추적',
      color: '#253140',
    },
    {
      id: 4,
      icon: FiGithub,
      label: 'GitHub 연동',
      color: '#296CF2',
    },
    {
      id: 5,
      icon: FiTarget,
      label: '목표 달성',
      color: '#253140',
    },
    {
      id: 6,
      icon: FiUser,
      label: '개인화',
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
              개발자의 성장을
              <br />
              <span style={{ color: '#296CF2' }}>자동으로.</span>
            </motion.h2>

            {/* Values List */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              {values.map((value, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-center gap-4"
                >
                  <span className="text-3xl">{value.icon}</span>
                  <span
                    className="text-lg font-medium"
                    style={{ color: '#253140' }}
                  >
                    {value.text}
                  </span>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Right: Value Cards Grid */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-6"
          >
            {valueCards.map((card, index) => {
              const Icon = card.icon
              return (
                <motion.div
                  key={card.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                  viewport={{ once: true }}
                  className="group relative rounded-2xl p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                  style={{ backgroundColor: '#F2F2F2' }}
                >
                  <div
                    className="inline-flex h-12 w-12 items-center justify-center rounded-xl mb-4 transition-transform duration-300 group-hover:scale-110"
                    style={{ backgroundColor: card.color }}
                  >
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <h3
                    className="text-lg font-bold"
                    style={{ color: '#253140' }}
                  >
                    {card.label}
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
