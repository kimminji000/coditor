/**
 * Auto-Icon System
 * Automatically adds contextual icons/emojis to text based on keywords
 * Enhances visual comprehension without manual annotation
 */

interface IconMapping {
  keywords: string[]
  icon: string
  position?: 'before' | 'after'
}

/**
 * Icon mappings for different contexts
 * Organized by category for easy maintenance
 */
const iconMappings: IconMapping[] = [
  // Technology & Programming
  { keywords: ['React', '리액트'], icon: '⚛️', position: 'before' },
  { keywords: ['TypeScript', '타입스크립트'], icon: '📘', position: 'before' },
  { keywords: ['JavaScript', '자바스크립트'], icon: '📜', position: 'before' },
  { keywords: ['Python', '파이썬'], icon: '🐍', position: 'before' },
  { keywords: ['Java', '자바'], icon: '☕', position: 'before' },
  { keywords: ['Docker', '도커'], icon: '🐳', position: 'before' },
  { keywords: ['Git', '깃'], icon: '🔀', position: 'before' },
  { keywords: ['GitHub'], icon: '🐙', position: 'before' },
  { keywords: ['API'], icon: '🔌', position: 'before' },
  {
    keywords: ['Database', '데이터베이스', 'DB'],
    icon: '🗄️',
    position: 'before',
  },

  // Development Concepts
  {
    keywords: ['bug', '버그', 'error', '오류'],
    icon: '🐛',
    position: 'before',
  },
  {
    keywords: ['fix', '수정', 'patch', '패치'],
    icon: '🔧',
    position: 'before',
  },
  {
    keywords: ['feature', '기능', 'enhancement', '개선'],
    icon: '✨',
    position: 'before',
  },
  {
    keywords: ['performance', '성능', 'optimization', '최적화'],
    icon: '⚡',
    position: 'before',
  },
  {
    keywords: ['security', '보안', 'vulnerability', '취약점'],
    icon: '🔒',
    position: 'before',
  },
  { keywords: ['test', '테스트', 'testing'], icon: '🧪', position: 'before' },
  {
    keywords: ['documentation', '문서', 'docs'],
    icon: '📚',
    position: 'before',
  },

  // Actions & States
  {
    keywords: ['success', '성공', 'completed'],
    icon: '✅',
    position: 'before',
  },
  { keywords: ['warning', '경고', 'caution'], icon: '⚠️', position: 'before' },
  { keywords: ['important', '중요'], icon: '❗', position: 'before' },
  {
    keywords: ['tip', '팁', 'hint', '힌트'],
    icon: '💡',
    position: 'before',
  },
  { keywords: ['note', '참고'], icon: '📝', position: 'before' },
  { keywords: ['question', '질문'], icon: '❓', position: 'before' },

  // Learning & Progress
  { keywords: ['learn', '학습', 'study'], icon: '📖', position: 'before' },
  {
    keywords: ['practice', '연습', 'exercise'],
    icon: '🏋️',
    position: 'before',
  },
  { keywords: ['goal', '목표', 'target'], icon: '🎯', position: 'before' },
  { keywords: ['progress', '진행'], icon: '📈', position: 'before' },
  {
    keywords: ['achievement', '성취', 'milestone'],
    icon: '🏆',
    position: 'before',
  },

  // Communication
  { keywords: ['idea', '아이디어'], icon: '💭', position: 'before' },
  {
    keywords: ['discussion', '토론', 'debate'],
    icon: '💬',
    position: 'before',
  },
  { keywords: ['announcement', '공지'], icon: '📢', position: 'before' },
  { keywords: ['email', '이메일'], icon: '📧', position: 'before' },

  // Files & Resources
  { keywords: ['file', '파일'], icon: '📄', position: 'before' },
  { keywords: ['folder', '폴더', 'directory'], icon: '📁', position: 'before' },
  {
    keywords: ['download', '다운로드', 'save'],
    icon: '💾',
    position: 'before',
  },
  { keywords: ['upload', '업로드'], icon: '📤', position: 'before' },
  { keywords: ['link', '링크', 'url'], icon: '🔗', position: 'before' },

  // Time & Scheduling
  { keywords: ['time', '시간'], icon: '⏰', position: 'before' },
  { keywords: ['deadline', '마감', 'due'], icon: '⏳', position: 'before' },
  {
    keywords: ['schedule', '스케줄', 'calendar'],
    icon: '📅',
    position: 'before',
  },
]

/**
 * Adds icons to text based on keyword matching
 * Only adds icon once per keyword to avoid cluttering
 * @param text - Original text content
 * @returns Text with auto-inserted icons
 */
export const addAutoIcons = (text: string): string => {
  let result = text
  const processedKeywords = new Set<string>()

  // Process each icon mapping
  for (const mapping of iconMappings) {
    for (const keyword of mapping.keywords) {
      // Skip if we already processed this keyword
      if (processedKeywords.has(keyword.toLowerCase())) continue

      // Case-insensitive regex with word boundaries
      const regex = new RegExp(`\\b${keyword}\\b`, 'gi')

      // Check if keyword exists in text
      if (regex.test(result)) {
        // Replace first occurrence only
        result = result.replace(regex, (match) => {
          processedKeywords.add(keyword.toLowerCase())
          return mapping.position === 'after'
            ? `${match} ${mapping.icon}`
            : `${mapping.icon} ${match}`
        })

        // Break after first match to avoid duplicate icons
        break
      }
    }
  }

  return result
}

/**
 * Extracts icon for a specific keyword
 * Useful for programmatically getting icons
 * @param keyword - Keyword to get icon for
 * @returns Icon emoji or empty string
 */
export const getIconForKeyword = (keyword: string): string => {
  const mapping = iconMappings.find((m) =>
    m.keywords.some((k) => k.toLowerCase() === keyword.toLowerCase()),
  )
  return mapping?.icon || ''
}

/**
 * Checks if text contains any auto-icon keywords
 * @param text - Text to check
 * @returns True if text contains keywords that would trigger icons
 */
export const hasAutoIconKeywords = (text: string): boolean => {
  return iconMappings.some((mapping) =>
    mapping.keywords.some((keyword) => {
      const regex = new RegExp(`\\b${keyword}\\b`, 'i')
      return regex.test(text)
    }),
  )
}
