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
          <h1 className="text-4xl font-bold text-white mb-4">
            태그를 찾을 수 없습니다
          </h1>
          <p className="text-white/70 mb-8">
            요청하신 태그가 존재하지 않습니다.
          </p>
          <Link
            to="/tags"
            className="rounded-xl bg-gradient-to-r from-blue-500 to-indigo-500 px-8 py-3 text-sm font-medium text-white transition-all duration-300 hover:from-blue-600 hover:to-indigo-600 hover:scale-105 shadow-lg hover:shadow-blue-500/25"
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
            <div className="w-24 h-24 bg-gradient-to-r from-blue-500/20 to-indigo-500/20 rounded-full flex items-center justify-center backdrop-blur-sm border border-white/20 mx-auto mb-4">
              <div className="text-4xl text-white/80">
                <IconComponent />
              </div>
            </div>
          </div>

          <h1 className="text-5xl font-bold text-white mb-4">{tag.name}</h1>
          <p className="text-xl text-white/80 mb-6 max-w-2xl mx-auto">
            {tag.description}
          </p>

          <div className="flex items-center justify-center gap-6 text-sm">
            <span className="text-white/60 bg-white/10 px-3 py-1 rounded-full">
              {tag.category === 'domain'
                ? '도메인'
                : tag.category === 'tech'
                  ? '기술스택'
                  : tag.category === 'feature'
                    ? '기능'
                    : '기타'}
            </span>
            <span className="text-white/60">프로젝트 {tag.projectCount}개</span>
            <span
              className={`text-white/60 px-3 py-1 rounded-full ${
                tag.isPopular
                  ? 'bg-yellow-500/20 text-yellow-300'
                  : 'bg-white/10'
              }`}
            >
              {tag.isPopular ? '인기 태그' : '일반 태그'}
            </span>
          </div>
        </div>

        {/* 태그 통계 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white/10 backdrop-blur-sm rounded-xl border border-white/20 shadow-lg p-6 text-center">
            <div className="text-3xl font-bold text-blue-400 mb-2">
              {tag.projectCount}
            </div>
            <div className="text-white/70">관련 프로젝트</div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl border border-white/20 shadow-lg p-6 text-center">
            <div className="text-3xl font-bold text-indigo-400 mb-2">
              {tag.isPopular ? '인기' : '일반'}
            </div>
            <div className="text-white/70">태그 상태</div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl border border-white/20 shadow-lg p-6 text-center">
            <div className="text-3xl font-bold text-purple-400 mb-2">
              {tag.category === 'domain'
                ? '도메인'
                : tag.category === 'tech'
                  ? '기술'
                  : '기능'}
            </div>
            <div className="text-white/70">카테고리</div>
          </div>
        </div>

        {/* 관련 프로젝트 섹션 (목업) */}
        <div>
          <h2 className="text-2xl font-bold text-white mb-6">관련 프로젝트</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* 목업 프로젝트 카드들 */}
            {Array.from(
              { length: Math.min(tag.projectCount, 6) },
              (_, index) => (
                <div
                  key={index}
                  className="bg-white/10 backdrop-blur-sm rounded-xl border border-white/20 shadow-lg p-6 hover:shadow-xl transition-all duration-300 hover:scale-[1.02]"
                >
                  <div className="mb-4">
                    <div className="w-full h-32 bg-gradient-to-r from-blue-500/20 to-indigo-500/20 rounded-lg mb-3"></div>
                    <h3 className="text-lg font-semibold text-white mb-2">
                      {tag.name} 프로젝트 {index + 1}
                    </h3>
                    <p className="text-sm text-white/70 mb-4">
                      {tag.name} 기술을 활용한 샘플 프로젝트입니다. 실제
                      프로젝트 데이터가 연결되면 여기에 표시됩니다.
                    </p>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-white/60">
                      2024.01.{String(index + 1).padStart(2, '0')}
                    </span>
                    <button className="text-sm text-blue-400 hover:text-blue-300 font-medium">
                      자세히 보기 →
                    </button>
                  </div>
                </div>
              ),
            )}
          </div>

          {tag.projectCount === 0 && (
            <div className="text-center py-12">
              <div className="text-white/50 text-lg mb-2">
                아직 관련 프로젝트가 없습니다
              </div>
              <p className="text-white/40">
                이 태그를 사용한 프로젝트가 등록되면 여기에 표시됩니다.
              </p>
            </div>
          )}
        </div>

        {/* 액션 버튼들 */}
        <div className="flex justify-center gap-4 pt-8">
          <Link
            to="/tags"
            className="rounded-xl bg-white/10 backdrop-blur-sm border border-white/30 px-8 py-3 text-sm font-medium text-white transition-all duration-300 hover:bg-white/20 hover:scale-105"
          >
            ← 태그 목록으로 돌아가기
          </Link>
          <Link
            to="/explore"
            className="rounded-xl bg-gradient-to-r from-blue-500 to-indigo-500 px-8 py-3 text-sm font-medium text-white transition-all duration-300 hover:from-blue-600 hover:to-indigo-600 hover:scale-105 shadow-lg hover:shadow-blue-500/25"
          >
            프로젝트 탐색하기
          </Link>
        </div>
      </div>
    </AppLayout>
  )
}
