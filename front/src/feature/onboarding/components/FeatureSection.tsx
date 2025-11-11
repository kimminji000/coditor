import React from 'react'
import { motion } from 'framer-motion'
import { FiBook, FiZap, FiGithub } from 'react-icons/fi'

export const FeatureSection: React.FC = () => {
  const features = [
    {
      id: 1,
      icon: FiBook,
      title: 'Troubleshooting/TIL 자동화',
      description: '코드 커밋에서 자동으로 학습 내용을 추출합니다. 문제 해결 과정, 새로 배운 기술, 실수와 개선점을 AI가 분석하여 체계적인 TIL로 정리합니다.',
      color: '#296CF2',
      features: [
        '커밋 메시지 자동 분석',
        '코드 diff 기반 학습 추출',
        '문제 해결 패턴 기록',
      ],
    },
    {
      id: 2,
      icon: FiZap,
      title: 'JIT 기술 학습 튜터',
      description: '궁금한 점이 생기는 그 순간, AI 튜터가 함께합니다. 코드와 문맥을 이해하고 실시간으로 기술 가이드를 제공하여 즉시 배우고 적용할 수 있습니다.',
      color: '#253140',
      features: [
        '문맥 기반 실시간 답변',
        '코드 예제와 함께 설명',
        '베스트 프랙티스 제안',
      ],
    },
    {
      id: 3,
      icon: FiGithub,
      title: 'Archive/GitHub 자동 아카이빙',
      description: 'GitHub 활동이 자동으로 정리되어 나만의 개발 아카이브가 됩니다. 프로젝트 타임라인, 기술 스택 변화, 성장 궤적을 한눈에 확인하세요.',
      color: '#296CF2',
      features: [
        'GitHub 활동 자동 추적',
        '기술 스택 변화 시각화',
        '프로젝트 포트폴리오 생성',
      ],
    },
  ]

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
          className="text-center mb-16"
        >
          <div
            className="inline-block rounded-lg px-3 py-1 text-xs font-semibold uppercase tracking-wider mb-4"
            style={{ backgroundColor: '#296CF2', color: 'white' }}
          >
            Features
          </div>
          <h2
            className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6"
            style={{ color: '#253140' }}
          >
            개발자 성장의 모든 순간을{' '}
            <span style={{ color: '#296CF2' }}>자동으로</span>
          </h2>
          <p
            className="text-lg max-w-2xl mx-auto"
            style={{ color: '#253140', opacity: 0.7 }}
          >
            SSArchive의 핵심 기능으로 당신의 개발 여정을 기록하고 성장시키세요
          </p>
        </motion.div>

        {/* Feature Cards */}
        <div className="space-y-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <motion.div
                key={feature.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group rounded-3xl bg-white p-8 md:p-12 transition-all duration-300 hover:shadow-2xl"
              >
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                  {/* Left: Icon & Title */}
                  <div>
                    <div
                      className="inline-flex h-16 w-16 items-center justify-center rounded-2xl mb-6 transition-transform duration-300 group-hover:scale-110"
                      style={{ backgroundColor: feature.color }}
                    >
                      <Icon className="h-8 w-8 text-white" />
                    </div>
                    <h3
                      className="text-2xl md:text-3xl font-bold mb-4"
                      style={{ color: '#253140' }}
                    >
                      {feature.title}
                    </h3>
                    <p
                      className="text-base md:text-lg leading-relaxed"
                      style={{ color: '#253140', opacity: 0.7 }}
                    >
                      {feature.description}
                    </p>
                  </div>

                  {/* Right: Feature List */}
                  <div className="space-y-4">
                    {feature.features.map((item, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 + idx * 0.1 }}
                        viewport={{ once: true }}
                        className="flex items-center gap-3 rounded-xl p-4 transition-all duration-200"
                        style={{ backgroundColor: '#F2F2F2' }}
                      >
                        <div
                          className="flex-shrink-0 h-2 w-2 rounded-full"
                          style={{ backgroundColor: feature.color }}
                        />
                        <span
                          className="text-base font-medium"
                          style={{ color: '#253140' }}
                        >
                          {item}
                        </span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
