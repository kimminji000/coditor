import React from 'react'
import { Link, useParams } from 'react-router-dom'

import { allTags } from '@/feature/tag/data/tagData'
import { AppLayout } from '@/shared/layout/AppLayout'
import { getTagIcon } from '@/shared/utils/iconMapping'

export const TagDetailPage: React.FC = () => {
  const { tagId } = useParams<{ tagId: string }>()

  // 태그 데이터 찾기
  const tag = allTags.find((t) => t.id === tagId)

  if (!tag) {
    return (
      <AppLayout>
        <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-text-dark-primary mb-4">
            태그를 찾을 수 없습니다
          </h1>
          <p className="text-gray-600 dark:text-text-dark-secondary mb-8">
            요청하신 태그가 존재하지 않습니다.
          </p>
          <Link
            to="/tags"
            className="rounded-xl bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 px-8 py-3 text-sm font-semibold text-white transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-glow-primary"
          >
            태그 목록으로 돌아가기
          </Link>
        </div>
      </AppLayout>
    )
  }

  const IconComponent = getTagIcon(tag.name, tag.category)

  // (이전 버전 유지) 별도 추이/페이지네이션 없이 단순 상태와 고정 6개 목업 표시

  return (
    <AppLayout>
      <div className="space-y-8">
        {/* 태그 헤더 */}
        <div className="text-center">
          <div className="mb-6">
            <div className="w-24 h-24 bg-gradient-to-r from-primary-500/20 to-secondary-300/25 dark:from-primary-600/30 dark:to-secondary-400/35 rounded-full flex items-center justify-center glass-card mx-auto mb-4">
              <div className="text-4xl text-primary-600 dark:text-primary-400">
                <IconComponent />
              </div>
            </div>
          </div>

          <h1 className="text-5xl font-bold text-gray-900 dark:text-text-dark-primary mb-4">{tag.name}</h1>
          <p className="text-xl text-gray-700 dark:text-text-dark-secondary mb-6 max-w-2xl mx-auto">
            {tag.description}
          </p>

          <div className="flex items-center justify-center gap-6 text-sm">
            <span className="text-gray-700 dark:text-text-dark-secondary font-semibold bg-secondary-200/50 dark:bg-background-dark-elevated px-3 py-1 rounded-full border border-secondary-300/40 dark:border-border-dark">
              {tag.category === 'domain'
                ? '도메인'
                : tag.category === 'tech'
                  ? '기술스택'
                  : tag.category === 'feature'
                    ? '기능'
                    : '기타'}
            </span>
            <span className="text-gray-600 dark:text-text-dark-tertiary font-medium">프로젝트 {tag.projectCount}개</span>
            <span
              className={`font-semibold px-3 py-1 rounded-full ${
                tag.isPopular
                  ? 'bg-yellow-400/20 text-yellow-800 dark:text-yellow-300 border border-yellow-500/40'
                  : 'bg-gray-100 dark:bg-background-dark-elevated text-gray-700 dark:text-text-dark-secondary border border-gray-200 dark:border-border-dark'
              }`}
            >
              {tag.isPopular ? '인기 태그' : '일반 태그'}
            </span>
          </div>
        </div>

        {/* 태그 통계 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="glass-card rounded-xl shadow-lg p-6 text-center hover:shadow-elevated-light dark:hover:shadow-elevated-dark transition-all duration-300">
            <div className="text-3xl font-bold text-primary-500 dark:text-primary-400 mb-2">
              {tag.projectCount}
            </div>
            <div className="text-gray-600 dark:text-text-dark-secondary font-medium">관련 프로젝트</div>
          </div>
          <div className="glass-card rounded-xl shadow-lg p-6 text-center hover:shadow-elevated-light dark:hover:shadow-elevated-dark transition-all duration-300">
            <div className="text-3xl font-bold text-secondary-600 dark:text-secondary-400 mb-2">
              {tag.isPopular ? '인기' : '일반'}
            </div>
            <div className="text-gray-600 dark:text-text-dark-secondary font-medium">태그 상태</div>
          </div>
          <div className="glass-card rounded-xl shadow-lg p-6 text-center hover:shadow-elevated-light dark:hover:shadow-elevated-dark transition-all duration-300">
            <div className="text-3xl font-bold text-accent-600 dark:text-accent-400 mb-2">
              {tag.category === 'domain'
                ? '도메인'
                : tag.category === 'tech'
                  ? '기술'
                  : '기능'}
            </div>
            <div className="text-gray-600 dark:text-text-dark-secondary font-medium">카테고리</div>
          </div>
        </div>

        {/* 관련 프로젝트 섹션 (목업) */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-text-dark-primary mb-6">관련 프로젝트</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* 목업 프로젝트 카드들 */}
            {Array.from(
              { length: Math.min(tag.projectCount, 6) },
              (_, index) => (
                <div
                  key={index}
                  className="group bg-white dark:bg-background-dark-card rounded-xl border border-gray-200 dark:border-border-dark shadow-md p-6 hover:shadow-xl hover:border-primary-300 dark:hover:border-primary-600 transition-all duration-300 hover:scale-[1.02] relative overflow-hidden"
                >
                  {/* 배경 패턴 */}
                  <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-primary-100/30 to-secondary-100/20 dark:from-primary-900/15 dark:to-secondary-900/10 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                  <div className="relative z-10">
                    <div className="mb-4">
                      {/* 썸네일 - 자연스러운 그라데이션 */}
                      <div className={`w-full h-32 rounded-lg mb-3 shadow-sm border ${
                        index % 3 === 0
                          ? 'bg-gradient-to-br from-primary-200 to-primary-300 dark:from-primary-800 dark:to-primary-700 border-primary-300 dark:border-primary-600'
                          : index % 3 === 1
                            ? 'bg-gradient-to-br from-accent-200 to-accent-300 dark:from-accent-800 dark:to-accent-700 border-accent-300 dark:border-accent-600'
                            : 'bg-gradient-to-br from-yellow-200 to-yellow-300 dark:from-yellow-800 dark:to-yellow-700 border-yellow-300 dark:border-yellow-600'
                      }`}></div>
                      <h3 className="text-lg font-bold text-gray-900 dark:text-text-dark-primary mb-2 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                        {tag.name} 프로젝트 {index + 1}
                      </h3>
                      <p className="text-sm text-gray-700 dark:text-text-dark-secondary mb-4 font-medium">
                        {tag.name} 기술을 활용한 샘플 프로젝트입니다. 실제
                        프로젝트 데이터가 연결되면 여기에 표시됩니다.
                      </p>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-gray-600 dark:text-text-dark-tertiary bg-gray-100 dark:bg-background-dark-elevated px-2 py-1 rounded-md border border-gray-200 dark:border-border-dark">
                        2024.01.{String(index + 1).padStart(2, '0')}
                      </span>
                      <button className="text-sm text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300 font-bold">
                        자세히 보기 →
                      </button>
                    </div>
                  </div>
                </div>
              ),
            )}
          </div>

          {tag.projectCount === 0 && (
            <div className="text-center py-12">
              <div className="text-gray-500 dark:text-text-dark-secondary text-lg mb-2">
                아직 관련 프로젝트가 없습니다
              </div>
              <p className="text-gray-400 dark:text-text-dark-tertiary">
                이 태그를 사용한 프로젝트가 등록되면 여기에 표시됩니다.
              </p>
            </div>
          )}
        </div>

        {/* 액션 버튼들 */}
        <div className="flex justify-center gap-4 pt-8">
          <Link
            to="/tags"
            className="rounded-xl glass-frosted px-8 py-3 text-sm font-semibold text-gray-700 dark:text-text-dark-primary transition-all duration-300 hover:bg-secondary-200/50 dark:hover:bg-background-dark-elevated hover:scale-105"
          >
            ← 태그 목록으로 돌아가기
          </Link>
          <Link
            to="/explore"
            className="rounded-xl bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 px-8 py-3 text-sm font-semibold text-white transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-glow-primary"
          >
            프로젝트 탐색하기
          </Link>
        </div>
      </div>
    </AppLayout>
  )
}
