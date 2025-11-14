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
 * 2025-11-11: Archive와 Projects 통합으로 /projects가 메인 프로젝트 페이지
 */
export const navItems: readonly NavItem[] = [
  { to: '/projects', label: 'PROJECTS' },
  { to: '/chat', label: 'CHAT' },
  // 추가 네비게이션 아이템은 여기에 추가
]
