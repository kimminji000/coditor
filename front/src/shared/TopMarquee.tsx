import React from 'react'

interface TopMarqueeProps {
  items: readonly string[]
  speedMs?: number
  ariaLabel?: string
  className?: string
  fullBleed?: boolean
}

export const TopMarquee: React.FC<TopMarqueeProps> = ({
  items,
  speedMs = 30000,
  ariaLabel = '상단 마키: 기술 스택 및 도메인',
  className,
  fullBleed = false,
}) => {
  const style = {
    ['--marquee-duration' as unknown as string]: `${speedMs}ms`,
  } as React.CSSProperties

  const containerClass = fullBleed
    ? 'marquee relative overflow-hidden bg-white/80 dark:bg-background-dark-card/40 backdrop-blur-sm w-full border-b border-gray-200 dark:border-border-dark'
    : 'marquee relative overflow-hidden rounded-xl border border-gray-200 dark:border-border-dark bg-white/80'

  return (
    <section aria-label={ariaLabel} className={className ?? 'w-full'}>
      {/* 시각용 애니메이션 컨테이너 */}
      <div className={containerClass} style={style}>
        <div
          className="marquee__fade-left pointer-events-none absolute inset-y-0 left-0 w-20"
          aria-hidden
          role="presentation"
        />
        <div
          className="marquee__fade-right pointer-events-none absolute inset-y-0 right-0 w-20"
          aria-hidden
          role="presentation"
        />

        <div className="marquee__viewport">
          {/* 트랙을 2개 렌더링하여 무한 반복 */}
          <div className="marquee__track">
            <ul className="marquee__content">
              {items.map((item) => (
                <li key={`a-${item}`} className="marquee__pill">
                  {item}
                </li>
              ))}
            </ul>
            <ul className="marquee__content" aria-hidden>
              {items.map((item) => (
                <li key={`b-${item}`} className="marquee__pill">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* 스크린 리더용 정적 콘텐츠 */}
      <div className="sr-only" aria-live="off">
        {items.join(', ')}
      </div>
    </section>
  )
}
