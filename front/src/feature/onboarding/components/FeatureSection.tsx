import { motion } from 'framer-motion'
import React from 'react'
import { FiBook, FiZap, FiGithub } from 'react-icons/fi'

export const FeatureSection: React.FC = () => {
  const features = [
    {
      id: 1,
      icon: FiBook,
      title: '개발 일지 자동 작성',
      description:
        '코드만 작성하면 AI가 오늘의 학습을 자동으로 정리합니다. 어제 고민했던 버그, 새로 배운 기술, 개선한 코드 패턴이 깔끔한 개발 일지로 완성됩니다.',
      color: '#296CF2',
      features: [
        '매일 자동으로 일지 생성',
        '해결한 문제와 배운 점 정리',
        '나만의 개발 노하우 축적',
      ],
    },
    {
      id: 2,
      icon: FiZap,
      title: '막힐 때 바로 배우는 AI 튜터',
      description:
        '코드를 작성하다 막혔을 때, AI 튜터가 실시간으로 도와줍니다. 당신의 코드 맥락을 이해하고, 지금 필요한 지식을 예제와 함께 설명해드립니다.',
      color: '#253140',
      features: [
        '막히는 순간 바로 질문',
        '내 코드를 이해하는 맞춤 답변',
        '실전 예제로 바로 적용',
      ],
    },
    {
      id: 3,
      icon: FiGithub,
      title: '성장 궤적 자동 기록',
      description:
        '당신의 GitHub 활동이 자동으로 포트폴리오가 됩니다. 프로젝트별 기술 스택, 해결한 문제들, 성장 곡선을 타임라인으로 한눈에 확인하세요.',
      color: '#296CF2',
      features: [
        'GitHub 연동 자동 기록',
        '기술 스택별 성장 시각화',
        '프로젝트 히스토리 정리',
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
