import React from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { FiMessageCircle, FiArchive, FiArrowRight } from 'react-icons/fi'

export const FinalCTASection: React.FC = () => {
  return (
    <section
      className="relative min-h-screen flex items-center justify-center px-6 md:px-12 lg:px-16 py-24"
      style={{ backgroundColor: '#253140' }}
    >
      {/* Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-20 blur-3xl" style={{ backgroundColor: '#296CF2' }} />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full opacity-20 blur-3xl" style={{ backgroundColor: '#296CF2' }} />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-wider mb-8"
          style={{
            backgroundColor: 'rgba(41, 108, 242, 0.1)',
            color: '#296CF2',
            border: '1px solid rgba(41, 108, 242, 0.3)'
          }}
        >
          시작하기
        </motion.div>

        {/* Main Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl lg:text-7xl font-extrabold tracking-tight mb-8 leading-tight"
          style={{ color: 'white' }}
        >
          지금 바로
          <br />
          <span style={{ color: '#296CF2' }}>프로젝트를 시작</span>하세요
        </motion.h2>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="text-lg md:text-xl mb-12 max-w-2xl mx-auto"
          style={{ color: 'white', opacity: 0.8 }}
        >
          AI 코치와 대화를 시작하거나,
          <br />
          과거 프로젝트를 탐색해보세요.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-20"
        >
          {/* Primary CTA */}
          <Link
            to="/chat"
            className="group relative inline-flex items-center justify-center gap-3 rounded-2xl px-10 py-5 text-lg font-bold transition-all duration-300 hover:scale-105 shadow-2xl overflow-hidden"
            style={{ backgroundColor: '#296CF2', color: 'white' }}
          >
            {/* Shine Effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
            <FiMessageCircle className="h-6 w-6 relative z-10" />
            <span className="relative z-10">AI 채팅 시작하기</span>
            <FiArrowRight className="h-5 w-5 relative z-10 group-hover:translate-x-1 transition-transform duration-300" />
          </Link>

          {/* Secondary CTA */}
          <Link
            to="/projects"
            className="group inline-flex items-center justify-center gap-3 rounded-2xl border-2 px-10 py-5 text-lg font-bold transition-all duration-300 hover:scale-105"
            style={{
              borderColor: 'rgba(255, 255, 255, 0.3)',
              color: 'white',
              backgroundColor: 'rgba(255, 255, 255, 0.05)'
            }}
          >
            <FiArchive className="h-6 w-6 group-hover:rotate-12 transition-transform duration-300" />
            <span>프로젝트 둘러보기</span>
          </Link>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-4xl mx-auto"
        >
          {[
            { value: '1,200+', label: '누적 프로젝트' },
            { value: '13기', label: '수상작 포함' },
            { value: 'AI', label: '분석 가능' },
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
              viewport={{ once: true }}
              className="rounded-2xl p-6 transition-all duration-300 hover:scale-105"
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid rgba(255, 255, 255, 0.1)'
              }}
            >
              <div
                className="text-3xl font-extrabold mb-2"
                style={{ color: '#296CF2' }}
              >
                {stat.value}
              </div>
              <div
                className="text-sm font-medium"
                style={{ color: 'white', opacity: 0.8 }}
              >
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom Text */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          viewport={{ once: true }}
          className="mt-16 text-sm"
          style={{ color: 'white', opacity: 0.5 }}
        >
          SSAFY 학생을 위한 프로젝트 준비 플랫폼
        </motion.p>
      </div>
    </section>
  )
}
