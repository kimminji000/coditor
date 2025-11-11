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
                SSArchive는 GitHub 커밋을 분석해 자동으로 TIL(Today I Learned)을 생성합니다.
                코드에서 배운 점을 추출하고, 문제 해결 과정을 기록하며,
                기술 스택의 변화를 추적합니다.
              </p>
              <p
                className="text-lg leading-relaxed"
                style={{ color: '#253140', opacity: 0.7 }}
              >
                더 이상 수동으로 TIL을 작성할 필요가 없습니다.
                코드를 작성하면, 성장은 자동으로 기록됩니다.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
