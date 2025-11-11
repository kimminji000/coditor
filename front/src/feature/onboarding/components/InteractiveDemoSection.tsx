import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiSearch, FiStar, FiUsers, FiCode, FiArrowRight } from 'react-icons/fi'
import { Link } from 'react-router-dom'

export const InteractiveDemoSection: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('')
  const [showResults, setShowResults] = useState(false)

  const sampleProjects = [
    {
      id: 1,
      title: 'AI 기반 헬스케어 플랫폼',
      team: '건강지킴이',
      award: '우수상',
      similarity: 85,
      tags: ['AI', 'Healthcare', 'React', 'FastAPI'],
      generation: '12기',
    },
    {
      id: 2,
      title: '스마트 홈 IoT 시스템',
      team: '커넥티드홈',
      award: '입선',
      similarity: 72,
      tags: ['IoT', 'React', 'Node.js', 'MQTT'],
      generation: '11기',
    },
    {
      id: 3,
      title: '운동 루틴 추천 앱',
      team: '피트니스메이트',
      award: '장려상',
      similarity: 68,
      tags: ['Mobile', 'AI', 'Flutter', 'Django'],
      generation: '13기',
    },
  ]

  const handleSearch = () => {
    if (searchQuery.trim()) {
      setShowResults(true)
    }
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center px-8 md:px-16 lg:px-24 bg-gradient-to-br from-purple-50 via-blue-50 to-cyan-50 dark:from-background-dark dark:via-background-dark-elevated dark:to-background-dark">
      {/* Decorative Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-purple-400/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/3 w-96 h-96 bg-cyan-400/20 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto w-full">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="inline-flex items-center rounded-full border border-purple-400/40 bg-purple-100/60 dark:bg-purple-900/30 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-purple-700 dark:text-purple-200 mb-6">
            체험해보기
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-gray-900 dark:text-text-dark-primary mb-6">
            <span className="text-purple-600 dark:text-purple-300">지금 바로</span> 체험해보세요
          </h2>
          <p className="text-lg text-gray-600 dark:text-text-dark-secondary max-w-3xl mx-auto">
            실제 SSArchive 검색 기능을 미리 경험해보세요
          </p>
        </motion.div>

        {/* Interactive Demo Box */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="relative rounded-3xl border border-purple-400/30 bg-white/90 dark:bg-background-dark-card/90 backdrop-blur-sm p-8 md:p-12 shadow-elevated-light dark:shadow-elevated-dark"
        >
          {/* Search Bar */}
          <div className="mb-8">
            <div className="relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                placeholder="예: AI 헬스케어, 스마트홈, 운동 추천..."
                className="w-full rounded-2xl border border-gray-300 dark:border-border-dark bg-white dark:bg-background-dark-card px-6 py-4 pl-14 text-base text-gray-900 dark:text-text-dark-primary placeholder-gray-500 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-400 transition-all duration-200"
              />
              <FiSearch className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
              <button
                onClick={handleSearch}
                className="absolute right-2 top-1/2 -translate-y-1/2 inline-flex items-center gap-2 rounded-xl bg-gradient-primary px-6 py-2.5 text-sm font-semibold text-white shadow-glow-primary hover:scale-105 transition-transform duration-200"
              >
                검색
              </button>
            </div>
          </div>

          {/* Results */}
          <AnimatePresence>
            {showResults && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.4 }}
                className="space-y-4"
              >
                <div className="flex items-center justify-between mb-4">
                  <p className="text-sm font-semibold text-gray-700 dark:text-text-dark-secondary">
                    {sampleProjects.length}개의 유사 프로젝트를 찾았습니다
                  </p>
                  <Link
                    to="/projects"
                    className="text-sm font-semibold text-primary-600 dark:text-primary-300 hover:underline"
                  >
                    전체 보기 →
                  </Link>
                </div>

                {sampleProjects.map((project, index) => (
                  <motion.div
                    key={project.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="group rounded-2xl border border-gray-200 dark:border-border-dark bg-gray-50 dark:bg-background-dark-elevated p-6 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-pointer"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h4 className="text-lg font-bold text-gray-900 dark:text-text-dark-primary group-hover:text-primary-600 dark:group-hover:text-primary-300 transition-colors duration-200">
                            {project.title}
                          </h4>
                          {project.award && (
                            <span className="inline-flex items-center gap-1 rounded-full bg-yellow-100 dark:bg-yellow-900/30 px-3 py-1 text-xs font-semibold text-yellow-700 dark:text-yellow-200">
                              <FiStar className="h-3 w-3" />
                              {project.award}
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-text-dark-secondary">
                          <span className="inline-flex items-center gap-1">
                            <FiUsers className="h-4 w-4" />
                            {project.team}
                          </span>
                          <span>{project.generation}</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-primary-600 dark:text-primary-300">
                          {project.similarity}%
                        </div>
                        <div className="text-xs text-gray-500 dark:text-gray-400">유사도</div>
                      </div>
                    </div>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="inline-flex items-center gap-1 rounded-lg bg-white dark:bg-background-dark-card border border-gray-200 dark:border-border-dark px-3 py-1 text-xs font-medium text-gray-700 dark:text-text-dark-secondary"
                        >
                          <FiCode className="h-3 w-3" />
                          {tag}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>

          {/* CTA when no results */}
          {!showResults && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-center py-12"
            >
              <p className="text-gray-500 dark:text-gray-400 mb-6">
                위 검색창에 관심 있는 주제를 입력해보세요
              </p>
              <div className="flex flex-wrap gap-3 justify-center">
                {['AI 헬스케어', '스마트홈', '운동 추천'].map((example) => (
                  <button
                    key={example}
                    onClick={() => {
                      setSearchQuery(example)
                      setShowResults(true)
                    }}
                    className="rounded-lg border border-gray-300 dark:border-border-dark bg-white dark:bg-background-dark-card px-4 py-2 text-sm font-medium text-gray-700 dark:text-text-dark-secondary hover:border-primary-400 hover:text-primary-600 dark:hover:text-primary-300 transition-all duration-200"
                  >
                    {example}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 rounded-xl border border-primary-400/50 bg-white/70 dark:bg-background-dark-card/70 px-6 py-3 text-base font-semibold text-primary-600 dark:text-primary-300 hover:border-primary-500 hover:bg-white dark:hover:bg-background-dark-card transition-all duration-200"
          >
            전체 프로젝트 둘러보기
            <FiArrowRight className="h-5 w-5" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
