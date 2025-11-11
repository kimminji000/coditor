import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiSearch, FiArrowRight } from 'react-icons/fi'
import { Link } from 'react-router-dom'

export const InteractiveDemoSection: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('')
  const [showResults, setShowResults] = useState(false)

  const sampleProjects = [
    {
      id: 1,
      title: 'AI 기반 헬스케어 플랫폼',
      team: '건강지킴이',
      similarity: 85,
      generation: '12기',
    },
    {
      id: 2,
      title: '스마트 홈 IoT 시스템',
      team: '커넥티드홈',
      similarity: 72,
      generation: '11기',
    },
    {
      id: 3,
      title: '운동 루틴 추천 앱',
      team: '피트니스메이트',
      similarity: 68,
      generation: '13기',
    },
  ]

  const topCategories = [
    { name: 'AI/ML', percentage: 32, color: '#296CF2' },
    { name: 'IoT', percentage: 24, color: '#253140' },
    { name: 'Web App', percentage: 18, color: '#296CF2' },
    { name: 'Mobile', percentage: 15, color: '#253140' },
    { name: 'Others', percentage: 11, color: '#296CF2' },
  ]

  const handleSearch = () => {
    if (searchQuery.trim()) {
      setShowResults(true)
    }
  }

  return (
    <section
      className="relative min-h-screen flex items-center justify-center px-6 md:px-12 lg:px-16 py-24"
      style={{ backgroundColor: '#F2F2F2' }}
    >
      <div className="relative z-10 max-w-7xl mx-auto w-full">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div
            className="inline-block rounded-lg px-3 py-1 text-xs font-semibold uppercase tracking-wider mb-4"
            style={{ backgroundColor: '#296CF2', color: 'white' }}
          >
            체험해보기
          </div>
          <h2
            className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6"
            style={{ color: '#253140' }}
          >
            지금 바로 검색해보세요
          </h2>
        </motion.div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left: Search Demo */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="rounded-3xl bg-white p-8"
          >
            <h3
              className="text-xl font-bold mb-6"
              style={{ color: '#253140' }}
            >
              프로젝트 검색
            </h3>

            {/* Search Bar */}
            <div className="relative mb-6">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                placeholder="예: AI 헬스케어"
                className="w-full rounded-xl border px-4 py-3 pl-12 text-base focus:outline-none focus:ring-2 transition-all duration-200"
                style={{
                  borderColor: '#E5E5E5',
                  color: '#253140',
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = '#296CF2'
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = '#E5E5E5'
                }}
              />
              <FiSearch
                className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5"
                style={{ color: '#253140', opacity: 0.5 }}
              />
              <button
                onClick={handleSearch}
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded-lg px-4 py-2 text-sm font-semibold text-white transition-all duration-200 hover:scale-105"
                style={{ backgroundColor: '#296CF2' }}
              >
                검색
              </button>
            </div>

            {/* Results */}
            <AnimatePresence>
              {showResults && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-3"
                >
                  <p
                    className="text-sm font-semibold mb-3"
                    style={{ color: '#253140', opacity: 0.7 }}
                  >
                    {sampleProjects.length}개의 유사 프로젝트
                  </p>
                  {sampleProjects.map((project, index) => (
                    <motion.div
                      key={project.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                      className="rounded-xl p-4 transition-all duration-200 hover:shadow-lg"
                      style={{ backgroundColor: '#F2F2F2' }}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h4
                            className="font-bold mb-1"
                            style={{ color: '#253140' }}
                          >
                            {project.title}
                          </h4>
                          <p
                            className="text-sm"
                            style={{ color: '#253140', opacity: 0.6 }}
                          >
                            {project.team} • {project.generation}
                          </p>
                        </div>
                        <div
                          className="text-lg font-bold"
                          style={{ color: '#296CF2' }}
                        >
                          {project.similarity}%
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>

            {!showResults && (
              <div className="text-center py-8">
                <p style={{ color: '#253140', opacity: 0.5 }}>
                  검색어를 입력해보세요
                </p>
              </div>
            )}
          </motion.div>

          {/* Right: Top Categories */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="rounded-3xl bg-white p-8"
          >
            <h3
              className="text-xl font-bold mb-6"
              style={{ color: '#253140' }}
            >
              인기 카테고리
            </h3>

            <div className="space-y-4">
              {topCategories.map((category, index) => (
                <motion.div
                  key={category.name}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                  viewport={{ once: true }}
                  className="space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <span
                      className="text-sm font-semibold"
                      style={{ color: '#253140' }}
                    >
                      {category.name}
                    </span>
                    <span
                      className="text-sm font-bold"
                      style={{ color: category.color }}
                    >
                      {category.percentage}%
                    </span>
                  </div>
                  <div
                    className="h-2 rounded-full overflow-hidden"
                    style={{ backgroundColor: '#F2F2F2' }}
                  >
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${category.percentage}%` }}
                      transition={{ duration: 0.8, delay: 0.4 + index * 0.1 }}
                      viewport={{ once: true }}
                      className="h-full rounded-full"
                      style={{ backgroundColor: category.color }}
                    />
                  </div>
                </motion.div>
              ))}
            </div>

            <Link
              to="/projects"
              className="mt-8 inline-flex items-center gap-2 text-sm font-semibold transition-all duration-200 hover:gap-3"
              style={{ color: '#296CF2' }}
            >
              전체 프로젝트 둘러보기
              <FiArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
