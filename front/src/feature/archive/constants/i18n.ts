/**
 * 다국어 지원 상수 및 유틸리티
 */

export type Language = 'ko' | 'en'

export const TRANSLATIONS = {
  ko: {
    bookmark: '북마크',
    views: '조회수',
    team: '팀 규모',
    technologies: '기술 스택',
    projectType: '프로젝트 유형',
    teamSize: {
      '1-2': '1-2명',
      '3-4': '3-4명',
      '4-5': '4-5명',
      '5-6': '5-6명',
      '6-7': '6-7명',
      '7-8': '7-8명',
      '8+': '8명+',
    },
    duration: {
      '1-week': '1주',
      '2-weeks': '2주',
      '3-weeks': '3주',
      '4-weeks': '4주',
      '2-months': '2개월',
      '3-months': '3개월',
      '4-months': '4개월',
      '8-weeks-plus': '8주+',
    },
    completionStatus: {
      completed: '완료',
      'in-progress': '진행 중',
      improving: '개선 중',
      paused: '일시 정지',
    },
    card: {
      bookmarked: '북마크됨',
      bookmark: '북마크',
      views: '조회수',
      retry: '다시 시도',
    },
    common: {
      loading: '로딩 중...',
      error: '오류',
      success: '성공',
      noResults: '검색 결과가 없습니다',
      retrying: '다시 시도 중...',
    },
  },
  en: {
    bookmark: 'Bookmark',
    views: 'Views',
    team: 'Team Size',
    technologies: 'Technologies',
    projectType: 'Project Type',
    teamSize: {
      '1-2': '1-2',
      '3-4': '3-4',
      '4-5': '4-5',
      '5-6': '5-6',
      '6-7': '6-7',
      '7-8': '7-8',
      '8+': '8+',
    },
    duration: {
      '1-week': '1 week',
      '2-weeks': '2 weeks',
      '3-weeks': '3 weeks',
      '4-weeks': '4 weeks',
      '2-months': '2 months',
      '3-months': '3 months',
      '4-months': '4 months',
      '8-weeks-plus': '8+ weeks',
    },
    completionStatus: {
      completed: 'Completed',
      'in-progress': 'In Progress',
      improving: 'Improving',
      paused: 'Paused',
    },
    card: {
      bookmarked: 'Bookmarked',
      bookmark: 'Bookmark',
      views: 'Views',
      retry: 'Retry',
    },
    common: {
      loading: 'Loading...',
      error: 'Error',
      success: 'Success',
      noResults: 'No results found',
      retrying: 'Retrying...',
    },
  },
} as const

export const getTranslation = (language: Language = 'ko') => {
  return TRANSLATIONS[language]
}
