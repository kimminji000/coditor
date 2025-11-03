# 🎨 SSArchive 새 테마 - 빠른 시작 가이드

## ✨ 변경 사항 요약

SSArchive UI가 **현대적이고 세련된 AI/Tech 서비스 감성**으로 완전히 리뉴얼되었습니다!

### 주요 변경점

✅ **새로운 색상 팔레트**
- Primary: 네이비 블루 (#1E2A78)
- Secondary: 라벤더 블루 (#CBD3FF)
- Accent: 민트 (#46C1A1)
- Alternative: 코랄 (#FF8C70)

✅ **라이트 & 다크 모드 지원**
- 크림화이트 라이트 모드
- 프로페셔널 다크 모드 (#121212)

✅ **향상된 Glassmorphism 효과**
- 세련된 투명도와 블러
- 부드러운 그림자와 테두리

✅ **WCAG AA 준수**
- 모든 텍스트 대비 4.5:1 이상

---

## 🚀 즉시 사용 가능한 컴포넌트

### 1. 버튼

```tsx
// Primary Button (Accent)
<button className="px-6 py-3 bg-gradient-to-r from-accent-400 to-accent-600 text-white rounded-lg font-medium transition-all duration-300 hover:from-accent-500 hover:to-accent-700 hover:scale-105 hover:shadow-glow-accent">
  Click Me
</button>

// Outlined Button
<button className="px-6 py-3 border-2 border-primary-500 text-primary-600 dark:text-secondary-300 rounded-lg font-medium transition-all duration-300 hover:bg-primary-500/10 hover:scale-105">
  Secondary
</button>

// Glass Button
<button className="px-6 py-3 glass-card rounded-lg font-medium text-text-light-primary dark:text-text-dark-primary transition-all duration-300 hover:shadow-elevated-light dark:hover:shadow-elevated-dark hover:scale-105">
  Glass Effect
</button>
```

### 2. 카드

```tsx
// Glass Card
<div className="glass-card rounded-2xl p-6 transition-all duration-500 hover:shadow-elevated-light dark:hover:shadow-elevated-dark hover:-translate-y-2">
  <h3 className="text-xl font-bold text-text-light-primary dark:text-text-dark-primary mb-3">
    Card Title
  </h3>
  <p className="text-sm text-text-light-secondary dark:text-text-dark-secondary">
    Card description goes here
  </p>
</div>
```

### 3. 태그

```tsx
// Tech Tag (Accent)
<span className="px-3 py-1.5 text-xs font-medium bg-gradient-to-r from-accent-400/15 to-accent-500/20 text-accent-700 dark:text-accent-300 rounded-full border border-accent-400/30">
  React
</span>

// Status Badge (Primary)
<span className="px-4 py-2 bg-gradient-to-r from-primary-500/15 to-secondary-300/20 text-primary-700 dark:text-secondary-200 rounded-full font-medium border border-primary-400/30">
  In Progress
</span>

// Simple Tag
<span className="px-3 py-1.5 text-xs font-medium bg-secondary-100/70 dark:bg-background-dark-elevated text-text-light-secondary dark:text-text-dark-secondary rounded-full border border-secondary-200/40">
  Tag
</span>
```

### 4. 입력 필드

```tsx
<input
  type="text"
  placeholder="Enter text..."
  className="w-full px-4 py-3 rounded-lg border border-secondary-200/40 dark:border-border-dark bg-background-light-card/60 dark:bg-background-dark-card/60 text-text-light-primary dark:text-text-dark-primary placeholder-text-light-tertiary dark:placeholder-text-dark-tertiary transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-accent-400/50 focus:border-accent-400"
/>
```

---

## 🎨 주요 색상 사용법

### Primary (Navy)
```tsx
// 배경
className="bg-primary-500"

// 텍스트
className="text-primary-600 dark:text-primary-400"

// 테두리
className="border-primary-500"

// 그라데이션
className="bg-gradient-to-r from-primary-500 to-primary-700"
```

### Secondary (Lavender)
```tsx
// 배경
className="bg-secondary-200 dark:bg-secondary-800"

// 텍스트
className="text-secondary-600 dark:text-secondary-300"

// 테두리
className="border-secondary-200/40"
```

### Accent (Mint)
```tsx
// 배경
className="bg-accent-400 hover:bg-accent-500"

// 텍스트
className="text-accent-600 dark:text-accent-400"

// 그림자 Glow
className="hover:shadow-glow-accent"
```

### Coral (Alternative)
```tsx
// 배경
className="bg-coral-400"

// 텍스트
className="text-coral-500 dark:text-coral-400"
```

---

## 🌓 다크 모드 패턴

### 기본 패턴
모든 색상 관련 클래스에 `dark:` 접두사를 추가합니다:

```tsx
<div className="bg-white dark:bg-gray-900 text-gray-900 dark:text-white">
  Content
</div>
```

### 텍스트 색상
```tsx
// Primary Text
className="text-text-light-primary dark:text-text-dark-primary"

// Secondary Text
className="text-text-light-secondary dark:text-text-dark-secondary"

// Tertiary Text
className="text-text-light-tertiary dark:text-text-dark-tertiary"
```

### 배경 색상
```tsx
// Main Background
className="bg-background-light dark:bg-background-dark"

// Card Background
className="bg-background-light-card dark:bg-background-dark-card"

// Elevated Elements
className="bg-background-light-card dark:bg-background-dark-elevated"
```

### 테두리
```tsx
// Standard Border
className="border-secondary-200/40 dark:border-border-dark"

// Strong Border
className="border-border-light-strong dark:border-border-dark-strong"
```

---

## 🪟 Glassmorphism 클래스

### glass-card
주요 카드 컴포넌트에 사용. 강한 블러와 적절한 투명도.

```tsx
<div className="glass-card rounded-2xl p-6">
  Content
</div>
```

### glass-frosted
서브 요소나 오버레이에 사용. 더 투명하고 가벼운 느낌.

```tsx
<div className="glass-frosted rounded-xl p-4">
  Content
</div>
```

### glass-light / glass-dark
수동으로 라이트/다크 구분이 필요할 때:

```tsx
<div className="glass-light dark:glass-dark">
  Content
</div>
```

---

## 📐 그림자 효과

```tsx
// Glass Shadow
className="shadow-glass-light dark:shadow-glass-dark"

// Elevated Shadow (더 강한 효과)
className="shadow-elevated-light dark:shadow-elevated-dark"

// Glow Effect (호버 시)
className="hover:shadow-glow-accent"
className="hover:shadow-glow-primary"
```

---

## 🎯 실전 예제

### Hero Section
```tsx
<section className="relative min-h-screen bg-gradient-hero-light dark:bg-gradient-hero-dark">
  <div className="max-w-7xl mx-auto px-12 py-24">
    <h1 className="text-6xl font-bold text-text-light-primary dark:text-text-dark-primary mb-6">
      Welcome to SSArchive
    </h1>
    <p className="text-xl text-text-light-secondary dark:text-text-dark-secondary mb-8 max-w-2xl">
      현대적이고 세련된 프로젝트 아카이브
    </p>
    <button className="px-8 py-4 bg-gradient-to-r from-accent-400 to-accent-600 text-white rounded-xl font-medium text-lg transition-all duration-300 hover:from-accent-500 hover:to-accent-700 hover:scale-105 hover:shadow-glow-accent">
      시작하기
    </button>
  </div>
</section>
```

### Feature Card Grid
```tsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
  {features.map((feature) => (
    <article key={feature.id} className="glass-card rounded-2xl p-6 space-y-4 transition-all duration-500 hover:shadow-elevated-light dark:hover:shadow-elevated-dark hover:-translate-y-2">
      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary-500 to-secondary-400 flex items-center justify-center">
        <Icon className="w-6 h-6 text-white" />
      </div>
      <h3 className="text-xl font-bold text-text-light-primary dark:text-text-dark-primary">
        {feature.title}
      </h3>
      <p className="text-sm text-text-light-secondary dark:text-text-dark-secondary leading-relaxed">
        {feature.description}
      </p>
    </article>
  ))}
</div>
```

### Form Example
```tsx
<form className="glass-card rounded-2xl p-8 space-y-6 max-w-2xl">
  <div className="space-y-2">
    <label className="text-sm font-medium text-text-light-primary dark:text-text-dark-primary">
      이름
    </label>
    <input
      type="text"
      className="w-full px-4 py-3 rounded-lg border border-secondary-200/40 dark:border-border-dark bg-background-light-card/60 dark:bg-background-dark-card/60 text-text-light-primary dark:text-text-dark-primary transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-accent-400/50 focus:border-accent-400"
    />
  </div>
  
  <button type="submit" className="w-full py-3 bg-gradient-to-r from-accent-400 to-accent-600 text-white rounded-lg font-medium transition-all duration-300 hover:from-accent-500 hover:to-accent-700 hover:scale-[1.02] hover:shadow-glow-accent">
    제출하기
  </button>
</form>
```

---

## 📱 반응형 패턴

```tsx
// Mobile First
<div className="
  grid 
  grid-cols-1           // Mobile: 1 column
  sm:grid-cols-2        // Small: 2 columns
  lg:grid-cols-3        // Large: 3 columns
  xl:grid-cols-4        // XL: 4 columns
  gap-6
">
  {/* Cards */}
</div>

// Text Size
<h1 className="
  text-3xl              // Mobile
  sm:text-4xl           // Small
  lg:text-5xl           // Large
  font-bold
">
  Responsive Title
</h1>

// Padding
<div className="
  px-6 py-4            // Mobile
  sm:px-8 sm:py-6      // Small
  lg:px-12 lg:py-8     // Large
">
  Content
</div>
```

---

## 🎭 애니메이션 & 전환

### Hover Effects
```tsx
// Scale Up
className="transition-all duration-300 hover:scale-105"

// Translate Up
className="transition-all duration-500 hover:-translate-y-2"

// Glow
className="transition-all duration-300 hover:shadow-glow-accent"

// Color Change
className="text-text-light-secondary hover:text-accent-600 transition-colors"
```

### Fade In Animation
```tsx
<div className="animate-fade-in-up" style={{ animationDelay: '100ms' }}>
  Content
</div>
```

---

## 🔧 CSS 변수 사용

직접 CSS 변수를 사용하려면:

```tsx
<div style={{
  backgroundColor: 'var(--theme-bg-card)',
  color: 'var(--theme-text)',
  borderColor: 'var(--theme-border)'
}}>
  Content
</div>
```

### 사용 가능한 변수들
```css
/* Primary Colors */
--theme-primary
--theme-primary-light
--theme-primary-dark

/* Secondary Colors */
--theme-secondary
--theme-secondary-light
--theme-secondary-dark

/* Accent Colors */
--theme-accent
--theme-accent-light
--theme-accent-dark

/* Coral Colors */
--theme-coral
--theme-coral-light
--theme-coral-dark

/* Background (자동으로 라이트/다크 전환) */
--theme-bg
--theme-bg-card
--theme-bg-elevated

/* Text (자동으로 라이트/다크 전환) */
--theme-text
--theme-text-secondary
--theme-text-tertiary

/* Border (자동으로 라이트/다크 전환) */
--theme-border
--theme-border-strong
```

---

## 🎨 ThemeShowcase 페이지 확인

모든 새로운 디자인 요소를 한눈에 보려면:

```tsx
import { ThemeShowcase } from '@/shared/components/ThemeShowcase'

// 페이지에서 사용
<ThemeShowcase />
```

---

## 📚 추가 문서

더 자세한 내용은 다음 문서를 참고하세요:

- **상세 가이드**: `THEME_GUIDE.md`
- **Tailwind Config**: `tailwind.config.js`
- **Global Styles**: `src/index.css`

---

## ✅ 체크리스트

새 컴포넌트를 만들 때:

- [ ] 다크 모드 클래스 추가했나요? (`dark:...`)
- [ ] 텍스트 색상이 적절한가요? (`text-text-light-primary dark:text-text-dark-primary`)
- [ ] Hover 효과가 있나요? (`hover:scale-105`, `hover:shadow-...`)
- [ ] 전환 애니메이션이 부드러운가요? (`transition-all duration-300`)
- [ ] 접근성을 고려했나요? (aria-label, semantic HTML)

---

**Happy Coding! 🚀**

문의사항이 있으면 THEME_GUIDE.md를 참고하거나 팀에 문의하세요.

