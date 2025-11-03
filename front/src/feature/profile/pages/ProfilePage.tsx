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
        <div className="bg-white dark:bg-background-dark-card rounded-xl border border-gray-200 dark:border-border-dark shadow-lg p-8">
          <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
            {/* 프로필 이미지 */}
            <div className="flex-shrink-0">
              <img
                src={userData.avatar}
                alt={userData.name}
                className="w-32 h-32 rounded-full border-4 border-primary-200 dark:border-primary-700/50"
              />
            </div>

            {/* 사용자 정보 */}
            <div className="flex-1 text-center md:text-left">
              <h1 className="text-4xl font-bold text-gray-900 dark:text-text-dark-primary mb-2">
                {userData.name}
              </h1>
              <p className="text-gray-600 dark:text-text-dark-secondary mb-4">{userData.email}</p>
              <p className="text-gray-700 dark:text-text-dark-secondary mb-6 max-w-2xl">{userData.bio}</p>

              {/* 통계 */}
              <div className="flex flex-wrap justify-center md:justify-start gap-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary-500 mb-1">
                    {userData.projectCount}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-text-dark-secondary font-medium">프로젝트</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-secondary-600 mb-1">
                    {userData.bookmarkCount}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-text-dark-secondary font-medium">북마크</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-accent-600 mb-1">
                    {userData.following}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-text-dark-secondary font-medium">팔로잉</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-yellow-600 mb-1">
                    {userData.followers}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-text-dark-secondary font-medium">팔로워</div>
                </div>
              </div>

              {/* 액션 버튼 */}
              <div className="flex gap-4 mt-6 justify-center md:justify-start">
                <button className="rounded-xl bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 px-6 py-2 text-sm font-semibold text-white transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-glow-primary">
                  프로필 수정
                </button>
                <button className="rounded-xl glass-frosted px-6 py-2 text-sm font-semibold text-gray-700 dark:text-text-dark-primary transition-all duration-300 hover:bg-secondary-200/50 dark:hover:bg-background-dark-elevated hover:scale-105">
                  설정
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* 내 프로젝트 섹션 */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-text-dark-primary">내 프로젝트</h2>
            <div className="text-sm font-medium text-gray-500 dark:text-text-dark-tertiary">
              총 {userProjects.length}개
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {userProjects.map((project, index) => (
              <div
                key={project.id}
                className="group bg-white dark:bg-background-dark-card rounded-xl border border-gray-200 dark:border-border-dark shadow-md p-6 hover:shadow-xl hover:border-primary-300 dark:hover:border-primary-600 transition-all duration-300 hover:scale-[1.02] animate-fade-in-up relative overflow-hidden"
                style={{ animationDelay: `${index * 100}ms` }}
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
                      {project.title}
                    </h3>
                    <p className="text-sm text-gray-700 dark:text-text-dark-secondary mb-4 font-medium">
                      {project.summary}
                    </p>
                  </div>

                  {/* 태그 - 기술스택으로 통일 (파란색 계열) */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs font-semibold px-3 py-1 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-800 dark:text-primary-300 border border-primary-200 dark:border-primary-700"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between text-sm">
                    <span className="text-xs font-semibold text-gray-600 dark:text-text-dark-tertiary bg-gray-100 dark:bg-background-dark-elevated px-2 py-1 rounded-md border border-gray-200 dark:border-border-dark">{project.date}</span>
                    <span className="text-gray-800 dark:text-text-dark-secondary font-bold">
                      북마크 {project.bookmarkCount}개
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {userProjects.length === 0 && (
            <div className="text-center py-12">
              <div className="text-gray-500 dark:text-text-dark-secondary text-lg mb-2">
                아직 등록한 프로젝트가 없습니다
              </div>
              <p className="text-gray-400 dark:text-text-dark-tertiary">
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

