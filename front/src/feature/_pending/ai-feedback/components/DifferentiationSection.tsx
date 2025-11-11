import React from 'react'
import { FaBalanceScale, FaThumbsUp, FaExclamationCircle } from 'react-icons/fa'
import type { Differentiation } from '../types'

interface DifferentiationSectionProps {
  differentiation: Differentiation
}

export const DifferentiationSection: React.FC<DifferentiationSectionProps> = ({
  differentiation,
}) => {
  return (
    <section className="space-y-4">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-gradient-to-br from-accent-500 to-accent-600 rounded-xl flex items-center justify-center">
              <FaBalanceScale className="w-5 h-5 text-white" />
        </div>
        <h3 className="text-xl font-bold text-gray-900 dark:text-text-dark-primary">
          기술적 차별점 분석
        </h3>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {/* 핵심 포인트 */}
        <article className="relative overflow-hidden rounded-2xl border border-gray-200 dark:border-border-dark bg-white dark:bg-background-dark-card p-6 shadow-md">
          <div
            className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-primary-100/30 to-secondary-100/20 dark:from-primary-900/15 dark:to-secondary-900/10 rounded-full blur-3xl"
            aria-hidden="true"
          />
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-primary-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">1</span>
              </div>
              <h4 className="text-base font-bold text-gray-900 dark:text-text-dark-primary">
                핵심 포인트
              </h4>
            </div>
            <ul className="space-y-3">
              {differentiation.keyPoints.map((point, index) => (
                <li
                  key={index}
                  className="text-sm text-gray-700 dark:text-text-dark-secondary font-medium flex items-start gap-2"
                >
                  <span className="mt-1 w-1.5 h-1.5 rounded-full bg-primary-500 flex-shrink-0" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </article>

        {/* 강점 */}
        <article className="relative overflow-hidden rounded-2xl border border-accent-200 dark:border-accent-800 bg-accent-50/30 dark:bg-accent-900/10 p-6 shadow-md">
          <div
            className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-accent-100/30 to-accent-200/20 dark:from-accent-900/15 dark:to-accent-800/10 rounded-full blur-3xl"
            aria-hidden="true"
          />
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-accent-500 rounded-lg flex items-center justify-center">
                <FaThumbsUp className="w-4 h-4 text-white" />
              </div>
              <h4 className="text-base font-bold text-accent-700 dark:text-accent-400">
                강점
              </h4>
            </div>
            <ul className="space-y-3">
              {differentiation.strengths.map((strength, index) => (
                <li
                  key={index}
                  className="text-sm text-accent-800 dark:text-accent-300 font-medium flex items-start gap-2"
                >
                  <span className="mt-1 w-1.5 h-1.5 rounded-full bg-accent-600 flex-shrink-0" />
                  <span>{strength}</span>
                </li>
              ))}
            </ul>
          </div>
        </article>

        {/* 약점 */}
        <article className="relative overflow-hidden rounded-2xl border border-yellow-200 dark:border-yellow-800 bg-yellow-50/30 dark:bg-yellow-900/10 p-6 shadow-md">
          <div
            className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-yellow-100/30 to-yellow-200/20 dark:from-yellow-900/15 dark:to-yellow-800/10 rounded-full blur-3xl"
            aria-hidden="true"
          />
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-yellow-500 rounded-lg flex items-center justify-center">
                <FaExclamationCircle className="w-4 h-4 text-white" />
              </div>
              <h4 className="text-base font-bold text-yellow-700 dark:text-yellow-400">
                보완점
              </h4>
            </div>
            <ul className="space-y-3">
              {differentiation.weaknesses.map((weakness, index) => (
                <li
                  key={index}
                  className="text-sm text-yellow-800 dark:text-yellow-300 font-medium flex items-start gap-2"
                >
                  <span className="mt-1 w-1.5 h-1.5 rounded-full bg-yellow-600 flex-shrink-0" />
                  <span>{weakness}</span>
                </li>
              ))}
            </ul>
          </div>
        </article>
      </div>
    </section>
  )
}

