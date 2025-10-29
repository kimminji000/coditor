import React from 'react'
import { Link } from 'react-router-dom'

import { AppLayout } from '@/shared/layout/AppLayout'

export const NotFoundPage: React.FC = () => {
  return (
    <AppLayout>
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
        {/* 404 텍스트 - 부각된 디자인 */}
        <div className="mb-12">
          <h1 className="text-[10rem] font-black bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent mb-6 drop-shadow-2xl">
            404
          </h1>
          <h2 className="text-5xl font-bold text-white mb-6">
            페이지를 찾을 수 없습니다
          </h2>
          <p className="text-white/80 mb-8 max-w-lg leading-relaxed text-xl">
            요청하신 페이지가 존재하지 않거나 이동되었을 수 있습니다. 홈으로
            돌아가서 다시 시도해보세요.
          </p>
        </div>

        {/* 홈으로 이동 버튼 */}
        <div className="mb-8">
          <Link
            to="/explore"
            className="inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-blue-500 to-indigo-500 px-10 py-4 text-lg font-semibold text-white transition-all duration-300 hover:from-blue-600 hover:to-indigo-600 hover:scale-105 shadow-xl hover:shadow-blue-500/25"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
              />
            </svg>
            홈으로 돌아가기
          </Link>
        </div>

        {/* 추가 도움말 */}
        <div className="mt-12 text-center">
          <p className="text-white/50 text-sm mb-4">
            여전히 문제가 있으신가요?
          </p>
          <div className="flex justify-center gap-6 text-sm">
            <button className="text-white/60 hover:text-white/80 transition-colors">
              도움말 센터
            </button>
            <button className="text-white/60 hover:text-white/80 transition-colors">
              문의하기
            </button>
            <button className="text-white/60 hover:text-white/80 transition-colors">
              피드백
            </button>
          </div>
        </div>

        {/* 장식적 요소들 */}
        <div className="absolute top-20 left-10 w-20 h-20 bg-gradient-to-r from-blue-500/10 to-indigo-500/10 rounded-full blur-xl"></div>
        <div className="absolute bottom-20 right-10 w-32 h-32 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-full blur-xl"></div>
        <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 rounded-full blur-lg"></div>
      </div>
    </AppLayout>
  )
}
