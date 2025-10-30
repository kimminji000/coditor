import React, { useState } from 'react'
import { AppLayout } from '@/shared/layout/AppLayout'
import { SearchModal } from '@/feature/explore/components/SearchModal'
import type { Tag } from '@/feature/explore/types'

export const ProfilePage: React.FC = () => {
  const [isSearchModalOpen, setIsSearchModalOpen] = useState<boolean>(false)
  const [searchQuery, setSearchQuery] = useState<string>('')
  const [selectedTags, setSelectedTags] = useState<Tag[]>([])

  const handleSearchClick = () => {
    setIsSearchModalOpen(true)
  }

  const handleSearchModalClose = () => {
    setIsSearchModalOpen(false)
  }

  const handleSearchApply = (tags: Tag[], query: string) => {
    setSelectedTags(tags)
    setSearchQuery(query)
  }

  const handleTagRemove = (tagId: string) => {
    setSelectedTags((prev) => prev.filter((tag) => tag.id !== tagId))
  }

  // 목업 사용자 데이터
  const userData = {
    name: '홍길동',
    email: 'hong@example.com',
    avatar: 'https://ui-avatars.com/api/?name=홍길동&background=blue&color=fff',
    bio: '풀스택 개발자를 꿈꾸는 학생입니다. 다양한 프로젝트를 통해 성장하고 있습니다.',
    projectCount: 5,
    bookmarkCount: 12,
    following: 23,
    followers: 45,
  }

  // 목업 프로젝트 목록
  const userProjects = [
    {
      id: '1',
      title: 'React 기반 쇼핑몰 프로젝트',
      summary: 'React와 Node.js를 활용한 풀스택 쇼핑몰 애플리케이션',
      tags: ['React', 'Node.js', '이커머스'],
      date: '2024.01.15',
      bookmarkCount: 23,
    },
    {
      id: '2',
      title: 'AI 챗봇 서비스',
      summary: 'OpenAI API를 활용한 지능형 챗봇 서비스',
      tags: ['AI', 'Python', '협업'],
      date: '2024.02.10',
      bookmarkCount: 45,
    },
    {
      id: '3',
      title: '모바일 헬스케어 앱',
      summary: 'React Native로 개발한 건강 관리 모바일 애플리케이션',
      tags: ['React Native', '헬스케어', '모빌리티'],
      date: '2024.03.05',
      bookmarkCount: 18,
    },
  ]

  return (
    <AppLayout
      searchQuery={searchQuery}
      selectedTags={selectedTags}
      onSearchClick={handleSearchClick}
      onTagRemove={handleTagRemove}
      showSearch
    >
      <div className="space-y-8">
        {/* 프로필 헤더 */}
        <div className="bg-white/10 backdrop-blur-sm rounded-xl border border-white/20 shadow-lg p-8">
          <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
            {/* 프로필 이미지 */}
            <div className="flex-shrink-0">
              <img
                src={userData.avatar}
                alt={userData.name}
                className="w-32 h-32 rounded-full border-4 border-white/20"
              />
            </div>

            {/* 사용자 정보 */}
            <div className="flex-1 text-center md:text-left">
              <h1 className="text-4xl font-bold text-white mb-2">
                {userData.name}
              </h1>
              <p className="text-white/70 mb-4">{userData.email}</p>
              <p className="text-white/80 mb-6 max-w-2xl">{userData.bio}</p>

              {/* 통계 */}
              <div className="flex flex-wrap justify-center md:justify-start gap-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-400 mb-1">
                    {userData.projectCount}
                  </div>
                  <div className="text-sm text-white/70">프로젝트</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-indigo-400 mb-1">
                    {userData.bookmarkCount}
                  </div>
                  <div className="text-sm text-white/70">북마크</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-purple-400 mb-1">
                    {userData.following}
                  </div>
                  <div className="text-sm text-white/70">팔로잉</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-pink-400 mb-1">
                    {userData.followers}
                  </div>
                  <div className="text-sm text-white/70">팔로워</div>
                </div>
              </div>

              {/* 액션 버튼 */}
              <div className="flex gap-4 mt-6 justify-center md:justify-start">
                <button className="rounded-xl bg-gradient-to-r from-blue-500 to-indigo-500 px-6 py-2 text-sm font-medium text-white transition-all duration-300 hover:from-blue-600 hover:to-indigo-600 hover:scale-105 shadow-lg hover:shadow-blue-500/25">
                  프로필 수정
                </button>
                <button className="rounded-xl bg-white/10 backdrop-blur-sm border border-white/30 px-6 py-2 text-sm font-medium text-white transition-all duration-300 hover:bg-white/20 hover:scale-105">
                  설정
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* 내 프로젝트 섹션 */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-white">내 프로젝트</h2>
            <div className="text-sm text-white/60">
              총 {userProjects.length}개
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {userProjects.map((project, index) => (
              <div
                key={project.id}
                className="bg-white/10 backdrop-blur-sm rounded-xl border border-white/20 shadow-lg p-6 hover:shadow-xl transition-all duration-300 hover:scale-[1.02] animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="mb-4">
                  <div className="w-full h-32 bg-gradient-to-r from-blue-500/20 to-indigo-500/20 rounded-lg mb-3"></div>
                  <h3 className="text-lg font-semibold text-white mb-2">
                    {project.title}
                  </h3>
                  <p className="text-sm text-white/70 mb-4">
                    {project.summary}
                  </p>
                </div>

                {/* 태그 */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs bg-white/10 px-2 py-1 rounded-full text-white/70"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between text-sm">
                  <span className="text-xs text-white/60">{project.date}</span>
                  <span className="text-white/70">
                    북마크 {project.bookmarkCount}개
                  </span>
                </div>
              </div>
            ))}
          </div>

          {userProjects.length === 0 && (
            <div className="text-center py-12">
              <div className="text-white/50 text-lg mb-2">
                아직 등록한 프로젝트가 없습니다
              </div>
              <p className="text-white/40">
                첫 번째 프로젝트를 등록해보세요!
              </p>
            </div>
          )}
        </div>
      </div>

      {/* 검색 모달 */}
      <SearchModal
        isOpen={isSearchModalOpen}
        onClose={handleSearchModalClose}
        selectedTags={selectedTags}
        searchQuery={searchQuery}
        onApply={handleSearchApply}
      />
    </AppLayout>
  )
}

