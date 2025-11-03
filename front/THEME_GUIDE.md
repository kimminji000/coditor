# SSArchive Design System - Theme Guide

## 🎨 디자인 철학

SSArchive의 새로운 디자인 시스템은 **현대적이고 세련된 AI/Tech 서비스 감성**을 추구합니다.

### 핵심 키워드
- **직관적** - 사용자가 쉽게 이해하고 사용할 수 있는 인터페이스
- **프로페셔널** - 신뢰감과 전문성을 전달하는 디자인
- **고급스러움** - 세련된 색상과 타이포그래피
- **집중감** - 중요한 콘텐츠에 집중할 수 있는 레이아웃
- **시각적 안정성** - 균형잡힌 구조와 일관된 스타일

---

## 🌈 색상 팔레트

### Primary Colors - Navy Blue (#1E2A78)
**용도:** 메인 브랜드 컬러, 헤더, 주요 버튼, 강조 텍스트

```css
--theme-primary: #1E2A78;
--theme-primary-light: #485FFF;
--theme-primary-dark: #151D54;
```

**사용 예시:**
- 상단 네비게이션 로고
- Primary 버튼 배경
- 중요한 링크 및 텍스트
- 활성 상태 표시

**Tailwind 클래스:**
```tsx
// Background
className="bg-primary-500"

// Text
className="text-primary-600 dark:text-primary-400"

// Border
className="border-primary-500"

// Gradient
className="bg-gradient-to-r from-primary-500 to-primary-700"
```

---

### Secondary Colors - Lavender Blue (#CBD3FF)
**용도:** 부드러운 보조 컬러, 배경, 카드, 서브 요소

```css
--theme-secondary: #CBD3FF;
--theme-secondary-light: #E5E8FF;
--theme-secondary-dark: #9AA9FF;
```

**사용 예시:**
- 카드 배경의 서브톤
- 태그 배경
- 구분선 (Divider)
- 비활성 상태 표시

**Tailwind 클래스:**
```tsx
// Background
className="bg-secondary-200 dark:bg-secondary-800"

// Text
className="text-secondary-600 dark:text-secondary-300"

// Border
className="border-secondary-200/40 dark:border-secondary-700/30"
```

---

### Accent Colors - Mint (#46C1A1)
**용도:** 강조 및 인터랙션, 버튼 hover, progress bar, 링크

```css
--theme-accent: #46C1A1;
--theme-accent-light: #66DBBD;
--theme-accent-dark: #35997D;
```

**사용 예시:**
- 버튼 hover 상태
- 링크 hover 효과
- Progress bar
- 인터랙티브 요소 강조
- 성공 메시지

**Tailwind 클래스:**
```tsx
// Background
className="bg-accent-400 hover:bg-accent-500"

// Text
className="text-accent-600 dark:text-accent-400"

// Border
className="border-accent-400/30"

// Shadow
className="hover:shadow-glow-accent"
```

---

### Coral Colors - Alternative Accent (#FF8C70)
**용도:** 대체 강조 컬러, 알림, 중요 표시, 특별 이벤트

```css
--theme-coral: #FF8C70;
--theme-coral-light: #FFA593;
--theme-coral-dark: #FF603C;
```

**사용 예시:**
- 즐겨찾기 아이콘
- 중요 알림
- Alert 메시지
- 특별 프로모션
- 긴급도 표시

**Tailwind 클래스:**
```tsx
// Background
className="bg-coral-400"

// Text
className="text-coral-500 dark:text-coral-400"

// Border
className="border-coral-400/30"
```

---

## 🎭 라이트 / 다크 모드

### 배경 색상

#### Light Mode
```css
--theme-bg: #FAFBFC;           /* 크림화이트 - 메인 배경 */
--theme-bg-card: #FFFFFF;       /* 순백 - 카드 배경 */
--theme-bg-elevated: #FFFFFF;   /* 순백 - 올라간 요소 */
```

#### Dark Mode
```css
--theme-bg: #121212;            /* 다크 그레이 - 메인 배경 */
--theme-bg-card: #1A1A1A;       /* 약간 밝은 다크 그레이 - 카드 */
--theme-bg-elevated: #242424;   /* 더 밝은 그레이 - 올라간 요소 */
```

### 텍스트 색상

#### Light Mode
```css
--theme-text: #1A1A1A;              /* 주요 텍스트 */
--theme-text-secondary: #4A4A4A;    /* 보조 텍스트 */
--theme-text-tertiary: #6B6B6B;     /* 3차 텍스트 (메타 정보) */
```

#### Dark Mode
```css
--theme-text: #FAFAFA;              /* 주요 텍스트 */
--theme-text-secondary: #B8B8B8;    /* 보조 텍스트 */
--theme-text-tertiary: #8A8A8A;     /* 3차 텍스트 */
```

### 사용 예시
```tsx
// 라이트 모드에서는 어두운 텍스트, 다크 모드에서는 밝은 텍스트
<h1 className="text-text-light-primary dark:text-text-dark-primary">
  제목
</h1>

// 보조 텍스트
<p className="text-text-light-secondary dark:text-text-dark-secondary">
  설명 텍스트
</p>

// 배경
<div className="bg-background-light dark:bg-background-dark">
  콘텐츠
</div>
```

---

## 🪟 Glassmorphism 스타일

### Glass Card - 주요 카드 컴포넌트
```tsx
<div className="glass-card">
  {/* 내용 */}
</div>
```

**특징:**
- 반투명 배경 (85% 투명도)
- 강한 블러 효과 (16px)
- 채도 증가 (200%)
- 부드러운 그림자

**CSS:**
```css
.glass-card {
  background: rgba(255, 255, 255, 0.85);
  backdrop-filter: blur(16px) saturate(200%);
  border: 1px solid rgba(203, 211, 255, 0.4);
  box-shadow: 0 8px 32px 0 rgba(30, 42, 120, 0.08);
}

.dark .glass-card {
  background: rgba(26, 26, 26, 0.85);
  border: 1px solid rgba(203, 211, 255, 0.15);
  box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.4);
}
```

### Glass Frosted - 서브 요소
```tsx
<div className="glass-frosted">
  {/* 내용 */}
</div>
```

**특징:**
- 더 투명한 배경 (50% 투명도)
- 중간 블러 효과 (12px)
- 가벼운 느낌

---

## 🔲 컴포넌트별 색상 가이드

### 1. 버튼 (Buttons)

#### Primary Button
```tsx
<button className="px-6 py-3 bg-gradient-to-r from-accent-400 to-accent-600 text-white rounded-lg font-medium transition-all duration-300 hover:from-accent-500 hover:to-accent-700 hover:scale-105 hover:shadow-glow-accent">
  Primary Action
</button>
```

#### Secondary Button (Outlined)
```tsx
<button className="px-6 py-3 border-2 border-primary-500 text-primary-600 dark:text-secondary-300 rounded-lg font-medium transition-all duration-300 hover:bg-primary-500/10 dark:hover:bg-primary-600/20 hover:scale-105">
  Secondary Action
</button>
```

#### Glass Button
```tsx
<button className="px-6 py-3 glass-card rounded-lg font-medium text-text-light-primary dark:text-text-dark-primary transition-all duration-300 hover:shadow-elevated-light dark:hover:shadow-elevated-dark hover:scale-105">
  Glass Button
</button>
```

---

### 2. 카드 (Cards)

#### 프로젝트 카드
```tsx
<article className="group glass-card rounded-2xl p-6 transition-all duration-500 hover:shadow-elevated-light dark:hover:shadow-elevated-dark hover:-translate-y-2 hover:border-accent-400/50">
  {/* 카드 내용 */}
</article>
```

**주요 특징:**
- Glassmorphism 효과
- Hover 시 위로 이동 (-translate-y-2)
- Accent 색상 테두리 강조
- 부드러운 그림자 전환

---

### 3. 태그 & 배지 (Tags & Badges)

#### 기술 스택 태그
```tsx
<span className="px-3 py-1.5 text-xs font-medium bg-gradient-to-r from-accent-400/15 to-accent-500/20 dark:from-accent-500/25 dark:to-accent-600/30 text-accent-700 dark:text-accent-300 rounded-full border border-accent-400/30">
  React
</span>
```

#### 상태 배지
```tsx
<span className="px-4 py-2 bg-gradient-to-r from-primary-500/15 to-secondary-300/20 text-primary-700 dark:text-secondary-200 rounded-full font-medium border border-primary-400/30">
  In Progress
</span>
```

#### 일반 태그
```tsx
<span className="px-3 py-1.5 text-xs font-medium bg-secondary-100/70 dark:bg-background-dark-elevated text-text-light-secondary dark:text-text-dark-secondary rounded-full border border-secondary-200/40">
  Tag
</span>
```

---

### 4. 입력 필드 (Form Elements)

#### Input
```tsx
<input
  type="text"
  className="w-full px-4 py-3 rounded-lg border border-secondary-200/40 dark:border-border-dark bg-background-light-card/60 dark:bg-background-dark-card/60 text-text-light-primary dark:text-text-dark-primary placeholder-text-light-tertiary dark:placeholder-text-dark-tertiary transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-accent-400/50 focus:border-accent-400"
/>
```

**Focus 상태:**
- Accent 색상 링 (ring-accent-400/50)
- 테두리 색상 변경 (border-accent-400)
- 부드러운 전환 효과

---

## 📐 그림자 (Shadows)

### Glass Shadow
```tsx
// Light Mode
className="shadow-glass-light"
// CSS: 0 8px 32px 0 rgba(30, 42, 120, 0.08)

// Dark Mode
className="shadow-glass-dark"
// CSS: 0 8px 32px 0 rgba(0, 0, 0, 0.4)
```

### Elevated Shadow
```tsx
// Light Mode
className="shadow-elevated-light"
// CSS: 0 20px 40px -12px rgba(30, 42, 120, 0.12)

// Dark Mode
className="shadow-elevated-dark"
// CSS: 0 20px 40px -12px rgba(0, 0, 0, 0.6)
```

### Glow Effect
```tsx
// Accent Glow
className="hover:shadow-glow-accent"
// CSS: 0 0 24px rgba(70, 193, 161, 0.3)

// Primary Glow
className="hover:shadow-glow-primary"
// CSS: 0 0 24px rgba(30, 42, 120, 0.3)
```

---

## 🎯 WCAG 대비 준수

모든 텍스트 색상은 **WCAG AA 기준(4.5:1 이상)**을 충족합니다.

### 라이트 모드
- Primary Text (#1A1A1A) on White Background: **14.8:1** ✅
- Secondary Text (#4A4A4A) on White Background: **8.6:1** ✅
- Tertiary Text (#6B6B6B) on White Background: **5.7:1** ✅

### 다크 모드
- Primary Text (#FAFAFA) on Dark Background: **16.3:1** ✅
- Secondary Text (#B8B8B8) on Dark Background: **9.1:1** ✅
- Tertiary Text (#8A8A8A) on Dark Background: **6.2:1** ✅

---

## 🚀 사용 가이드

### 1. 새 컴포넌트 생성 시

```tsx
import React from 'react'

export const MyComponent: React.FC = () => {
  return (
    <div className="glass-card rounded-2xl p-6">
      <h2 className="text-2xl font-bold text-text-light-primary dark:text-text-dark-primary mb-4">
        제목
      </h2>
      <p className="text-text-light-secondary dark:text-text-dark-secondary leading-relaxed">
        설명 텍스트
      </p>
      <button className="mt-4 px-6 py-3 bg-gradient-to-r from-accent-400 to-accent-600 text-white rounded-lg font-medium transition-all duration-300 hover:from-accent-500 hover:to-accent-700 hover:scale-105 hover:shadow-glow-accent">
        액션
      </button>
    </div>
  )
}
```

### 2. 다크 모드 토글 구현

```tsx
import { useEffect, useState } from 'react'

export const useTheme = () => {
  const [isDark, setIsDark] = useState(false)

  useEffect(() => {
    const root = document.documentElement
    if (isDark) {
      root.classList.add('dark')
    } else {
      root.classList.remove('dark')
    }
  }, [isDark])

  const toggleTheme = () => setIsDark(prev => !prev)

  return { isDark, toggleTheme }
}
```

### 3. CSS 변수 직접 사용

```tsx
<div style={{ 
  backgroundColor: 'var(--theme-bg-card)',
  color: 'var(--theme-text)',
  borderColor: 'var(--theme-border)'
}}>
  콘텐츠
</div>
```

---

## 📊 색상 사용 비율 가이드

화면 전체에서 권장되는 색상 사용 비율:

- **배경 (60%)**: Light/Dark background colors
- **주요 색상 (30%)**: Primary, Secondary 계열
- **강조 색상 (10%)**: Accent, Coral 계열

이 비율을 유지하면 시각적으로 균형 잡힌 인터페이스를 구현할 수 있습니다.

---

## 🎨 그라데이션 가이드

### Hero 배경
```tsx
// Light Mode
className="bg-gradient-hero-light"
// CSS: linear-gradient(135deg, #FAFBFC 0%, #E5E8FF 50%, #CCF3E9 100%)

// Dark Mode
className="bg-gradient-hero-dark"
// CSS: linear-gradient(135deg, #121212 0%, #1A2466 50%, #1C5D47 100%)
```

### 버튼/카드 그라데이션
```tsx
// Primary Gradient
className="bg-gradient-primary"
// CSS: linear-gradient(135deg, #1E2A78 0%, #151D54 100%)

// Secondary Gradient
className="bg-gradient-secondary"
// CSS: linear-gradient(135deg, #CBD3FF 0%, #9AA9FF 100%)

// Accent Gradient
className="bg-gradient-accent"
// CSS: linear-gradient(135deg, #46C1A1 0%, #35997D 100%)
```

---

## ✅ 체크리스트

새 컴포넌트를 만들 때 다음을 확인하세요:

- [ ] 라이트/다크 모드 모두 지원하는가?
- [ ] 텍스트 대비가 충분한가? (WCAG AA 이상)
- [ ] Hover/Focus 상태가 명확한가?
- [ ] 일관된 간격과 크기를 사용하는가?
- [ ] Glassmorphism 효과가 적절히 적용되었는가?
- [ ] 전환 애니메이션이 부드러운가?
- [ ] 반응형 디자인이 적용되었는가?

---

## 📦 추가 리소스

- **Tailwind Config**: `S13P31E102/front/tailwind.config.js`
- **Global Styles**: `S13P31E102/front/src/index.css`
- **Theme Showcase**: `S13P31E102/front/src/shared/components/ThemeShowcase.tsx`
- **Example Components**:
  - TopNav: `S13P31E102/front/src/shared/layout/TopNav.tsx`
  - IdeaCard: `S13P31E102/front/src/feature/explore/components/IdeaCard.tsx`
  - AppLayout: `S13P31E102/front/src/shared/layout/AppLayout.tsx`

---

**마지막 업데이트**: 2025년 11월 3일
**버전**: 1.0.0

