import { motion } from 'framer-motion'
import React from 'react'
import { FiGithub, FiArrowRight } from 'react-icons/fi'
import { Link } from 'react-router-dom'

interface GitHubConnectCardProps {
  onConnect: () => void
  isLoading?: boolean
  error?: string | null
}

export const GitHubConnectCard: React.FC<GitHubConnectCardProps> = ({
  onConnect,
  isLoading = false,
  error = null,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="w-full max-w-md mx-auto"
    >
      {/* Logo */}
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold" style={{ color: '#296CF2' }}>
          SSArchive
        </h1>
      </div>

      {/* Card */}
      <div
        className="rounded-3xl p-8 md:p-12 bg-white shadow-2xl"
        style={{ border: '1px solid #F2F2F2' }}
      >
        {/* Title */}
        <h2
          className="text-2xl md:text-3xl font-bold mb-4 text-center"
          style={{ color: '#253140' }}
        >
          GitHub 계정 연동
        </h2>

        {/* Description */}
        <p
          className="text-base md:text-lg text-center mb-8"
          style={{ color: '#253140', opacity: 0.7 }}
        >
          SSArchive를 시작하려면
          <br />
          GitHub 계정이 필요합니다
        </p>

        {/* Error Message */}
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 p-4 rounded-xl"
            style={{
              backgroundColor: 'rgba(239, 68, 68, 0.1)',
              border: '1px solid rgba(239, 68, 68, 0.3)',
            }}
          >
            <p className="text-sm text-center" style={{ color: '#DC2626' }}>
              {error}
            </p>
          </motion.div>
        )}

        {/* GitHub Connect Button */}
        <button
          onClick={onConnect}
          disabled={isLoading}
          className="w-full group relative inline-flex items-center justify-center gap-3 rounded-2xl px-8 py-5 text-lg font-bold transition-all duration-300 hover:scale-105 shadow-xl disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 overflow-hidden"
          style={{ backgroundColor: '#24292E', color: 'white' }}
        >
          {/* Shine Effect */}
          {!isLoading && (
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
          )}

          <FiGithub className="h-6 w-6 relative z-10" />
          <span className="relative z-10">
            {isLoading ? '연동 중...' : 'GitHub로 계속하기'}
          </span>
          {!isLoading && (
            <FiArrowRight className="h-5 w-5 relative z-10 group-hover:translate-x-1 transition-transform duration-300" />
          )}
        </button>

        {/* Test Button - Skip to Chat */}
        <Link
          to="/chat"
          className="block w-full text-center mt-4 px-6 py-3 text-sm font-medium rounded-xl transition-all duration-200 hover:scale-[1.02]"
          style={{
            color: '#296CF2',
            border: '1px solid #296CF2',
            backgroundColor: 'transparent',
          }}
        >
          테스트: 채팅으로 바로가기
        </Link>

        {/* Info Text */}
        <p
          className="text-xs text-center mt-6"
          style={{ color: '#253140', opacity: 0.5 }}
        >
          GitHub OAuth를 통해 안전하게 연동됩니다
        </p>
      </div>

      {/* Bottom Text */}
      <p
        className="text-sm text-center mt-8"
        style={{ color: '#253140', opacity: 0.6 }}
      >
        연동 시 GitHub 프로필과 이메일 정보에 접근합니다
      </p>
    </motion.div>
  )
}
