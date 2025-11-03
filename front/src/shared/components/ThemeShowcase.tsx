import React from 'react'

/**
 * ThemeShowcase - 새로운 디자인 시스템 프리뷰
 * 
 * 이 컴포넌트는 새로운 테마의 색상, 컴포넌트, 스타일을 시연합니다.
 */
export const ThemeShowcase: React.FC = () => {
  return (
    <div className="space-y-16 py-12">
      {/* Header Section */}
      <section className="space-y-6">
        <h1 className="text-4xl font-bold text-text-light-primary dark:text-text-dark-primary">
          SSArchive Design System
        </h1>
        <p className="text-lg text-text-light-secondary dark:text-text-dark-secondary max-w-3xl">
          현대적이고 세련된 AI/Tech 서비스 감성을 담은 디자인 시스템입니다. 
          네이비, 라벤더 블루, 민트 색상을 기반으로 한 프로페셔널한 UI를 제공합니다.
        </p>
      </section>

      {/* Color Palette Section */}
      <section className="space-y-8">
        <h2 className="text-3xl font-bold text-text-light-primary dark:text-text-dark-primary">
          Color Palette
        </h2>
        
        {/* Primary Colors */}
        <div className="space-y-4">
          <h3 className="text-xl font-semibold text-text-light-primary dark:text-text-dark-primary">
            Primary - Navy Blue
          </h3>
          <p className="text-sm text-text-light-secondary dark:text-text-dark-secondary">
            메인 브랜드 컬러. 헤더, 주요 버튼, 강조 텍스트에 사용
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-4">
            <ColorSwatch color="bg-primary-500" hex="#1E2A78" label="Primary 500" />
            <ColorSwatch color="bg-primary-400" hex="#485FFF" label="Primary 400" />
            <ColorSwatch color="bg-primary-600" hex="#1A2466" label="Primary 600" />
            <ColorSwatch color="bg-primary-300" hex="#7687FF" label="Primary 300" />
            <ColorSwatch color="bg-primary-700" hex="#151D54" label="Primary 700" />
            <ColorSwatch color="bg-primary-200" hex="#A3AFFF" label="Primary 200" />
          </div>
        </div>

        {/* Secondary Colors */}
        <div className="space-y-4">
          <h3 className="text-xl font-semibold text-text-light-primary dark:text-text-dark-primary">
            Secondary - Lavender Blue
          </h3>
          <p className="text-sm text-text-light-secondary dark:text-text-dark-secondary">
            부드러운 보조 컬러. 배경, 카드, 서브 요소에 사용
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-4">
            <ColorSwatch color="bg-secondary-300" hex="#CBD3FF" label="Secondary 300" />
            <ColorSwatch color="bg-secondary-200" hex="#E5E8FF" label="Secondary 200" />
            <ColorSwatch color="bg-secondary-400" hex="#B3BEFF" label="Secondary 400" />
            <ColorSwatch color="bg-secondary-100" hex="#EFF1FF" label="Secondary 100" />
            <ColorSwatch color="bg-secondary-500" hex="#9AA9FF" label="Secondary 500" />
            <ColorSwatch color="bg-secondary-50" hex="#F7F8FF" label="Secondary 50" />
          </div>
        </div>

        {/* Accent Colors */}
        <div className="space-y-4">
          <h3 className="text-xl font-semibold text-text-light-primary dark:text-text-dark-primary">
            Accent - Mint
          </h3>
          <p className="text-sm text-text-light-secondary dark:text-text-dark-secondary">
            강조 및 인터랙션 컬러. 버튼 hover, progress bar, 링크에 사용
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-4">
            <ColorSwatch color="bg-accent-400" hex="#46C1A1" label="Accent 400" />
            <ColorSwatch color="bg-accent-300" hex="#66DBBD" label="Accent 300" />
            <ColorSwatch color="bg-accent-500" hex="#3EAD8F" label="Accent 500" />
            <ColorSwatch color="bg-accent-200" hex="#99E7D3" label="Accent 200" />
            <ColorSwatch color="bg-accent-600" hex="#35997D" label="Accent 600" />
            <ColorSwatch color="bg-accent-100" hex="#CCF3E9" label="Accent 100" />
          </div>
        </div>

        {/* Coral Alternative */}
        <div className="space-y-4">
          <h3 className="text-xl font-semibold text-text-light-primary dark:text-text-dark-primary">
            Coral - Alternative Accent
          </h3>
          <p className="text-sm text-text-light-secondary dark:text-text-dark-secondary">
            대체 강조 컬러. 알림, 중요 표시, 특별 이벤트에 사용
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-4">
            <ColorSwatch color="bg-coral-400" hex="#FF8C70" label="Coral 400" />
            <ColorSwatch color="bg-coral-300" hex="#FFA593" label="Coral 300" />
            <ColorSwatch color="bg-coral-500" hex="#FF7656" label="Coral 500" />
            <ColorSwatch color="bg-coral-200" hex="#FFC3B7" label="Coral 200" />
            <ColorSwatch color="bg-coral-600" hex="#FF603C" label="Coral 600" />
            <ColorSwatch color="bg-coral-100" hex="#FFE1DB" label="Coral 100" />
          </div>
        </div>
      </section>

      {/* Button Components */}
      <section className="space-y-8">
        <h2 className="text-3xl font-bold text-text-light-primary dark:text-text-dark-primary">
          Buttons
        </h2>
        
        <div className="space-y-6">
          {/* Primary Buttons */}
          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-text-light-primary dark:text-text-dark-primary">
              Primary Buttons
            </h3>
            <div className="flex flex-wrap gap-4">
              <button className="px-6 py-3 bg-gradient-to-r from-primary-500 to-primary-700 text-white rounded-lg font-medium transition-all duration-300 hover:from-primary-600 hover:to-primary-800 hover:scale-105 hover:shadow-glow-primary">
                Primary Action
              </button>
              <button className="px-6 py-3 bg-gradient-to-r from-accent-400 to-accent-600 text-white rounded-lg font-medium transition-all duration-300 hover:from-accent-500 hover:to-accent-700 hover:scale-105 hover:shadow-glow-accent">
                Accent Action
              </button>
              <button className="px-6 py-3 bg-gradient-to-r from-coral-400 to-coral-600 text-white rounded-lg font-medium transition-all duration-300 hover:from-coral-500 hover:to-coral-700 hover:scale-105">
                Alert Action
              </button>
            </div>
          </div>

          {/* Secondary Buttons */}
          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-text-light-primary dark:text-text-dark-primary">
              Secondary Buttons
            </h3>
            <div className="flex flex-wrap gap-4">
              <button className="px-6 py-3 border-2 border-primary-500 text-primary-600 dark:text-secondary-300 rounded-lg font-medium transition-all duration-300 hover:bg-primary-500/10 dark:hover:bg-primary-600/20 hover:scale-105">
                Outlined Primary
              </button>
              <button className="px-6 py-3 glass-card rounded-lg font-medium text-text-light-primary dark:text-text-dark-primary transition-all duration-300 hover:shadow-elevated-light dark:hover:shadow-elevated-dark hover:scale-105">
                Glass Button
              </button>
              <button className="px-6 py-3 bg-secondary-100 dark:bg-background-dark-elevated text-text-light-primary dark:text-text-dark-primary rounded-lg font-medium transition-all duration-300 hover:bg-secondary-200 dark:hover:bg-background-dark-card hover:scale-105">
                Subtle Button
              </button>
            </div>
          </div>

          {/* Icon Buttons */}
          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-text-light-primary dark:text-text-dark-primary">
              Icon Buttons
            </h3>
            <div className="flex flex-wrap gap-4">
              <button className="p-3 rounded-full bg-primary-500 text-white transition-all duration-300 hover:bg-primary-600 hover:scale-110">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </button>
              <button className="p-3 rounded-full glass-card transition-all duration-300 hover:shadow-elevated-light dark:hover:shadow-elevated-dark hover:scale-110">
                <svg className="w-5 h-5 text-accent-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>
              <button className="p-3 rounded-full border-2 border-coral-400 text-coral-500 transition-all duration-300 hover:bg-coral-400/10 hover:scale-110">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Card Components */}
      <section className="space-y-8">
        <h2 className="text-3xl font-bold text-text-light-primary dark:text-text-dark-primary">
          Cards
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Glass Card */}
          <div className="glass-card rounded-2xl p-6 space-y-4 transition-all duration-300 hover:shadow-elevated-light dark:hover:shadow-elevated-dark hover:-translate-y-1">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary-500 to-secondary-400 flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-text-light-primary dark:text-text-dark-primary">
              Glass Card
            </h3>
            <p className="text-sm text-text-light-secondary dark:text-text-dark-secondary leading-relaxed">
              Glassmorphism 스타일의 카드. 투명도와 블러 효과로 세련된 느낌을 제공합니다.
            </p>
            <div className="flex gap-2">
              <span className="px-3 py-1 text-xs font-medium bg-primary-500/10 text-primary-700 dark:text-secondary-200 rounded-full border border-primary-400/30">
                Modern
              </span>
              <span className="px-3 py-1 text-xs font-medium bg-accent-400/10 text-accent-700 dark:text-accent-300 rounded-full border border-accent-400/30">
                Glass
              </span>
            </div>
          </div>

          {/* Elevated Card */}
          <div className="bg-background-light-card dark:bg-background-dark-card rounded-2xl p-6 space-y-4 shadow-glass-light dark:shadow-glass-dark border border-secondary-200/40 dark:border-border-dark transition-all duration-300 hover:shadow-elevated-light dark:hover:shadow-elevated-dark hover:-translate-y-1">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-accent-400 to-accent-600 flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-text-light-primary dark:text-text-dark-primary">
              Elevated Card
            </h3>
            <p className="text-sm text-text-light-secondary dark:text-text-dark-secondary leading-relaxed">
              섀도우 효과로 깊이감을 표현한 카드. 중요한 콘텐츠나 인터랙티브 요소에 적합합니다.
            </p>
            <div className="flex gap-2">
              <span className="px-3 py-1 text-xs font-medium bg-accent-400/10 text-accent-700 dark:text-accent-300 rounded-full border border-accent-400/30">
                Interactive
              </span>
              <span className="px-3 py-1 text-xs font-medium bg-secondary-200/60 dark:bg-background-dark-elevated text-text-light-secondary dark:text-text-dark-secondary rounded-full border border-secondary-200/40">
                Clean
              </span>
            </div>
          </div>

          {/* Gradient Card */}
          <div className="bg-gradient-to-br from-primary-500/10 via-secondary-300/20 to-accent-400/10 dark:from-primary-600/20 dark:via-secondary-400/20 dark:to-accent-500/15 rounded-2xl p-6 space-y-4 border border-primary-400/30 dark:border-secondary-300/20 transition-all duration-300 hover:-translate-y-1 relative overflow-hidden">
            <div className="absolute -right-4 -top-4 w-24 h-24 bg-gradient-to-br from-accent-400/20 to-coral-400/20 rounded-full blur-2xl"></div>
            <div className="relative">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-coral-400 to-coral-600 flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-text-light-primary dark:text-text-dark-primary mt-4">
                Gradient Card
              </h3>
              <p className="text-sm text-text-light-secondary dark:text-text-dark-secondary leading-relaxed mt-2">
                그라데이션 배경의 카드. 특별한 콘텐츠나 프로모션 강조에 효과적입니다.
              </p>
              <div className="flex gap-2 mt-4">
                <span className="px-3 py-1 text-xs font-medium bg-white/70 dark:bg-black/30 text-text-light-primary dark:text-text-dark-primary rounded-full backdrop-blur-sm">
                  Special
                </span>
                <span className="px-3 py-1 text-xs font-medium bg-white/70 dark:bg-black/30 text-text-light-primary dark:text-text-dark-primary rounded-full backdrop-blur-sm">
                  Featured
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Form Elements */}
      <section className="space-y-8">
        <h2 className="text-3xl font-bold text-text-light-primary dark:text-text-dark-primary">
          Form Elements
        </h2>
        
        <div className="glass-card rounded-2xl p-8 space-y-6 max-w-2xl">
          {/* Input Field */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-text-light-primary dark:text-text-dark-primary">
              Project Name
            </label>
            <input
              type="text"
              placeholder="Enter your project name..."
              className="w-full px-4 py-3 rounded-lg border border-secondary-200/40 dark:border-border-dark bg-background-light-card/60 dark:bg-background-dark-card/60 text-text-light-primary dark:text-text-dark-primary placeholder-text-light-tertiary dark:placeholder-text-dark-tertiary transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-accent-400/50 focus:border-accent-400"
            />
          </div>

          {/* Select Dropdown */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-text-light-primary dark:text-text-dark-primary">
              Category
            </label>
            <select className="w-full px-4 py-3 rounded-lg border border-secondary-200/40 dark:border-border-dark bg-background-light-card/60 dark:bg-background-dark-card/60 text-text-light-primary dark:text-text-dark-primary transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-accent-400/50 focus:border-accent-400">
              <option>AI/ML</option>
              <option>Web Development</option>
              <option>Mobile App</option>
              <option>IoT</option>
            </select>
          </div>

          {/* Textarea */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-text-light-primary dark:text-text-dark-primary">
              Description
            </label>
            <textarea
              rows={4}
              placeholder="Describe your project..."
              className="w-full px-4 py-3 rounded-lg border border-secondary-200/40 dark:border-border-dark bg-background-light-card/60 dark:bg-background-dark-card/60 text-text-light-primary dark:text-text-dark-primary placeholder-text-light-tertiary dark:placeholder-text-dark-tertiary transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-accent-400/50 focus:border-accent-400 resize-none"
            />
          </div>

          {/* Checkboxes */}
          <div className="space-y-3">
            <label className="text-sm font-medium text-text-light-primary dark:text-text-dark-primary">
              Technologies
            </label>
            <div className="space-y-2">
              {['React', 'TypeScript', 'TailwindCSS', 'Node.js'].map((tech) => (
                <label key={tech} className="flex items-center gap-3 cursor-pointer group">
                  <input
                    type="checkbox"
                    className="w-5 h-5 rounded border-2 border-secondary-300 dark:border-border-dark text-accent-500 focus:ring-2 focus:ring-accent-400/50 transition-all duration-200"
                  />
                  <span className="text-sm text-text-light-secondary dark:text-text-dark-secondary group-hover:text-accent-600 dark:group-hover:text-accent-400 transition-colors">
                    {tech}
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* Submit Button */}
          <button className="w-full py-3 bg-gradient-to-r from-accent-400 to-accent-600 text-white rounded-lg font-medium transition-all duration-300 hover:from-accent-500 hover:to-accent-700 hover:scale-[1.02] hover:shadow-glow-accent">
            Submit Project
          </button>
        </div>
      </section>

      {/* Badges & Tags */}
      <section className="space-y-8">
        <h2 className="text-3xl font-bold text-text-light-primary dark:text-text-dark-primary">
          Badges & Tags
        </h2>
        
        <div className="space-y-6">
          {/* Status Badges */}
          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-text-light-primary dark:text-text-dark-primary">
              Status Badges
            </h3>
            <div className="flex flex-wrap gap-3">
              <span className="px-4 py-2 bg-gradient-to-r from-accent-400/15 to-accent-500/20 text-accent-700 dark:text-accent-300 rounded-full font-medium border border-accent-400/30">
                Active
              </span>
              <span className="px-4 py-2 bg-gradient-to-r from-primary-500/15 to-secondary-300/20 text-primary-700 dark:text-secondary-200 rounded-full font-medium border border-primary-400/30">
                In Progress
              </span>
              <span className="px-4 py-2 bg-gradient-to-r from-coral-400/15 to-coral-500/20 text-coral-700 dark:text-coral-300 rounded-full font-medium border border-coral-400/30">
                Urgent
              </span>
              <span className="px-4 py-2 bg-secondary-100/70 dark:bg-background-dark-elevated text-text-light-secondary dark:text-text-dark-secondary rounded-full font-medium border border-secondary-200/40">
                Draft
              </span>
            </div>
          </div>

          {/* Tech Tags */}
          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-text-light-primary dark:text-text-dark-primary">
              Technology Tags
            </h3>
            <div className="flex flex-wrap gap-2">
              {['React', 'TypeScript', 'Next.js', 'TailwindCSS', 'Node.js', 'Python', 'Docker', 'AWS'].map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1.5 text-xs font-medium bg-secondary-100/70 dark:bg-background-dark-elevated text-text-light-secondary dark:text-text-dark-secondary rounded-full border border-secondary-200/40 dark:border-border-dark transition-all duration-200 hover:bg-accent-400/15 hover:text-accent-700 dark:hover:text-accent-300 hover:border-accent-400/30 cursor-pointer"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Typography */}
      <section className="space-y-8">
        <h2 className="text-3xl font-bold text-text-light-primary dark:text-text-dark-primary">
          Typography
        </h2>
        
        <div className="space-y-6 glass-card rounded-2xl p-8">
          <h1 className="text-5xl font-bold text-text-light-primary dark:text-text-dark-primary">
            Heading 1
          </h1>
          <h2 className="text-4xl font-bold text-text-light-primary dark:text-text-dark-primary">
            Heading 2
          </h2>
          <h3 className="text-3xl font-semibold text-text-light-primary dark:text-text-dark-primary">
            Heading 3
          </h3>
          <h4 className="text-2xl font-semibold text-text-light-primary dark:text-text-dark-primary">
            Heading 4
          </h4>
          <p className="text-lg text-text-light-secondary dark:text-text-dark-secondary leading-relaxed">
            Body Large - 본문 텍스트의 큰 버전입니다. 중요한 설명이나 리드 문구에 사용됩니다.
          </p>
          <p className="text-base text-text-light-secondary dark:text-text-dark-secondary leading-relaxed">
            Body Regular - 일반적인 본문 텍스트입니다. 가독성을 위해 적절한 행간과 자간을 유지합니다.
          </p>
          <p className="text-sm text-text-light-tertiary dark:text-text-dark-tertiary leading-relaxed">
            Body Small - 작은 설명이나 부가 정보에 사용되는 텍스트입니다.
          </p>
          <p className="text-xs text-text-light-tertiary dark:text-text-dark-tertiary">
            Caption - 캡션이나 메타 정보를 표시하는 가장 작은 텍스트입니다.
          </p>
        </div>
      </section>
    </div>
  )
}

interface ColorSwatchProps {
  color: string
  hex: string
  label: string
}

const ColorSwatch: React.FC<ColorSwatchProps> = ({ color, hex, label }) => {
  return (
    <div className="space-y-2">
      <div className={`${color} w-full h-24 rounded-lg shadow-md border border-border-light dark:border-border-dark`}></div>
      <div className="text-xs text-center">
        <p className="font-medium text-text-light-primary dark:text-text-dark-primary">{label}</p>
        <p className="text-text-light-tertiary dark:text-text-dark-tertiary font-mono">{hex}</p>
      </div>
    </div>
  )
}

