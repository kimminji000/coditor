/**
 * 네비게이션 설정 및 메뉴 아이템 정의
 */

export interface NavItem {
  to: string
  label: string
}

/**
 * TopNav에서 사용하는 네비게이션 메뉴 아이템
 * 여기서 네비게이션 목록을 한 곳에서 관리합니다
 */
export const navItems: readonly NavItem[] = [
  { to: '/', label: 'HOME' },
  { to: '/explore', label: 'PROJECTS' },
  { to: '/tags', label: 'TAGS' },
  { to: '/ai-feedback', label: 'AI FEEDBACK' },
  { to: '/profile', label: 'PROFILE' },
  // 추가 네비게이션 아이템은 여기에 추가
  // { to: '/registration', label: '등록' },
]
