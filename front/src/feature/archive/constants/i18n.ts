/**
 * Archive V2 - i18n Constants
 * 2025-11-06: Korean and English translation strings
 */

export type Language = 'ko' | 'en'

export interface Translations {
  header: {
    serviceName: string
    searchPlaceholder: string
    voiceSearchAria: string
    languageSelect: string
  }
  filter: {
    title: string
    resetAll: string
    apply: string
    technologies: string
    projectTypes: string
    duration: string
    teamSize: string
    completionStatus: string
  }
  projectTypes: {
    'web-app': string
    mobile: string
    'ai-agent': string
    'data-viz': string
    iot: string
    game: string
    blockchain: string
    other: string
  }
  duration: {
    '1-week': string
    '2-weeks': string
    '4-weeks': string
    '8-weeks-plus': string
  }
  teamSize: {
    '1': string
    '2-3': string
    '4-5': string
    '6-plus': string
  }
  completionStatus: {
    'in-progress': string
    completed: string
    improving: string
  }
  card: {
    viewDetails: string
    bookmark: string
    views: string
    bookmarks: string
  }
  common: {
    loading: string
    error: string
    noResults: string
    retry: string
  }
}

export const translations: Record<Language, Translations> = {
  ko: {
    header: {
      serviceName: 'SSArchive',
      searchPlaceholder: '프로젝트명, 기술스택, 키워드 검색...',
      voiceSearchAria: 'AI 질문하기',
      languageSelect: '언어 선택',
    },
    filter: {
      title: '필터',
      resetAll: '초기화',
      apply: '적용',
      technologies: '기술스택',
      projectTypes: '프로젝트 유형',
      duration: '개발 기간',
      teamSize: '팀 규모',
      completionStatus: '완성도',
    },
    projectTypes: {
      'web-app': '웹 애플리케이션',
      mobile: '모바일',
      'ai-agent': 'AI 에이전트',
      'data-viz': '데이터 시각화',
      iot: 'IoT',
      game: '게임',
      blockchain: '블록체인',
      other: '기타',
    },
    duration: {
      '1-week': '1주',
      '2-weeks': '2주',
      '4-weeks': '4주',
      '8-weeks-plus': '8주 이상',
    },
    teamSize: {
      '1': '1명',
      '2-3': '2-3명',
      '4-5': '4-5명',
      '6-plus': '6명 이상',
    },
    completionStatus: {
      'in-progress': '진행중',
      completed: '완료',
      improving: '개선중',
    },
    card: {
      viewDetails: '상세보기',
      bookmark: '북마크',
      views: '조회',
      bookmarks: '북마크',
    },
    common: {
      loading: '로딩중...',
      error: '오류가 발생했습니다',
      noResults: '프로젝트를 찾을 수 없습니다',
      retry: '다시 시도',
    },
  },
  en: {
    header: {
      serviceName: 'SSArchive',
      searchPlaceholder: 'Search projects, tech stack, keywords...',
      voiceSearchAria: 'Ask AI',
      languageSelect: 'Language',
    },
    filter: {
      title: 'Filters',
      resetAll: 'Reset All',
      apply: 'Apply',
      technologies: 'Technologies',
      projectTypes: 'Project Types',
      duration: 'Duration',
      teamSize: 'Team Size',
      completionStatus: 'Status',
    },
    projectTypes: {
      'web-app': 'Web Application',
      mobile: 'Mobile',
      'ai-agent': 'AI Agent',
      'data-viz': 'Data Visualization',
      iot: 'IoT',
      game: 'Game',
      blockchain: 'Blockchain',
      other: 'Other',
    },
    duration: {
      '1-week': '1 Week',
      '2-weeks': '2 Weeks',
      '4-weeks': '4 Weeks',
      '8-weeks-plus': '8+ Weeks',
    },
    teamSize: {
      '1': '1 Person',
      '2-3': '2-3 People',
      '4-5': '4-5 People',
      '6-plus': '6+ People',
    },
    completionStatus: {
      'in-progress': 'In Progress',
      completed: 'Completed',
      improving: 'Improving',
    },
    card: {
      viewDetails: 'View Details',
      bookmark: 'Bookmark',
      views: 'Views',
      bookmarks: 'Bookmarks',
    },
    common: {
      loading: 'Loading...',
      error: 'An error occurred',
      noResults: 'No projects found',
      retry: 'Retry',
    },
  },
}

export const getTranslation = (lang: Language = 'ko'): Translations => {
  return translations[lang] || translations.ko
}
