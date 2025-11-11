import React from 'react'
import { motion } from 'framer-motion'
import { FiGithub } from 'react-icons/fi'

export const IntroSection: React.FC = () => {
  return (
    <section
      className="relative min-h-screen flex items-center justify-center px-6 md:px-12 lg:px-16 py-24"
      style={{ backgroundColor: '#F2F2F2' }}
    >
      <div className="relative z-10 max-w-7xl mx-auto w-full">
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
                  <FiGithub className="h-10 w-10 text-white" />
                </div>
                <p
                  className="text-lg font-semibold"
                  style={{ color: '#253140', opacity: 0.5 }}
                >
                  GitHub 연동으로 시작하는
                  <br />
                  자동 성장 기록
                </p>
              </div>
            </div>

            {/* Right: Content */}
            <div>
              <div
                className="inline-block rounded-lg px-3 py-1 text-xs font-semibold uppercase tracking-wider mb-4"
                style={{ backgroundColor: '#296CF2', color: 'white' }}
              >
                Automatic Tracking
              </div>
              <h2
                className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 leading-tight"
                style={{ color: '#253140' }}
              >
                매일의 코드가{' '}
                <span style={{ color: '#296CF2' }}>
                  자동으로 기록
                </span>
                됩니다
              </h2>
              <p
                className="text-lg leading-relaxed mb-6"
                style={{ color: '#253140', opacity: 0.7 }}
              >
                GitHub에 코드를 푸시하면, AI가 당신의 학습을 자동으로 분석합니다.
                오늘 해결한 문제, 배운 기술, 성장 포인트를
                자동으로 정리해 개발 일지를 만들어드립니다.
              </p>
              <p
                className="text-lg leading-relaxed"
                style={{ color: '#253140', opacity: 0.7 }}
              >
                더 이상 매일 일지를 작성하느라 시간을 쓸 필요가 없습니다.
                코딩에 집중하세요. 기록은 AI가 대신합니다.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
