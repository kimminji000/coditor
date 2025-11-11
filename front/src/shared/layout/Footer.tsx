import React from 'react'
import { HiBookOpen } from 'react-icons/hi'
import { Link } from 'react-router-dom'

export const Footer: React.FC = () => {
  return (
    <footer
      className="relative mt-auto border-t border-gray-700/50"
      style={{ backgroundColor: '#222426' }}
    >
      <div className="mx-auto max-w-7xl px-12 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          {/* 왼쪽: 로고 */}
          <div className="flex justify-center md:justify-start">
            <div className="flex items-center gap-3">
              <div className="w-16 h-16 bg-gradient-to-br from-primary-500/15 to-secondary-300/20 rounded-lg flex items-center justify-center border border-primary-500/30">
                <span className="text-2xl font-bold text-primary-400">SS</span>
              </div>
              <div>
                <div className="text-sm font-bold text-gray-100">SAMSUNG</div>
                <div className="text-xs text-gray-300">SW ACADEMY</div>
                <div className="text-xs text-gray-300">FOR YOUTH</div>
              </div>
            </div>
          </div>

          {/* 중앙: 저작권 및 링크 */}
          <div className="text-center space-y-3">
            <div className="flex items-center justify-center gap-3 text-sm">
              <Link
                to="/terms"
                className="text-gray-300 hover:text-secondary-300 font-medium transition-colors duration-200"
              >
                이용약관
              </Link>
              <span className="text-gray-500">|</span>
              <Link
                to="/privacy"
                className="text-primary-400 hover:text-primary-300 font-semibold transition-colors duration-200"
              >
                개인정보처리방침
              </Link>
            </div>

            <p className="text-xs text-gray-400 leading-relaxed">
              본 사이트의 콘텐츠는 저작권법의 보호를 받는 무단 전재 및 복사
              배포를 금합니다
            </p>

            <div className="flex items-center justify-center gap-4 text-xs text-gray-400">
              <span>공지사항</span>
              <span className="text-gray-600">•</span>
              <span>2학기 자율프로젝트 4주차 안내</span>
              <span className="text-gray-600">•</span>
              <span>2025.10.23</span>
            </div>

            <p className="text-xs text-gray-500 font-medium">
              Copyright © SAMSUNG All Rights Reserved.
            </p>
          </div>

          {/* 오른쪽: E-book 버튼 */}
          <div className="flex justify-center md:justify-end">
            <a
              href="https://edu.ssafy.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-glow-primary"
            >
              <HiBookOpen className="w-5 h-5" />
              <span>e-book</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
