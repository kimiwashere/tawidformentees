import type { CSSProperties, ReactNode } from 'react'
import './Cover.css'

export type CoverTone = 'sea' | 'mango' | 'sea-soft' | 'ink'

const palette: Record<CoverTone, { bg: string; arc: string; dot: string }> = {
  sea: { bg: 'var(--sea-brand)', arc: 'var(--arc-on-sea)', dot: 'var(--mango)' },
  mango: { bg: 'var(--mango-soft)', arc: 'var(--arc-on-mango-soft)', dot: 'var(--sea)' },
  'sea-soft': { bg: 'var(--sea-soft)', arc: 'var(--arc-on-sea-soft)', dot: 'var(--mango)' },
  ink: { bg: 'var(--night-raised)', arc: 'var(--arc-on-ink)', dot: 'var(--mango)' },
}

type CoverProps = {
  tone: CoverTone
  height: number
  /** thumb: article card · banner: event card · hero: event header · profile: community header. */
  variant?: 'thumb' | 'banner' | 'hero' | 'profile'
  children?: ReactNode
  className?: string
  style?: CSSProperties
}

/**
 * Brand cover art: the crossing arc rising out of the bottom edge with the
 * mango traveller dot on it. Stands in for photography on cards and headers.
 */
export function Cover({ tone, height, variant = 'thumb', children, className, style }: CoverProps) {
  const c = palette[tone]
  return (
    <div className={['cover', className].filter(Boolean).join(' ')} style={{ height, background: c.bg, ...style }}>
      <svg
        className="cover__art"
        viewBox={variant === 'thumb' ? '0 0 168 112' : variant === 'banner' ? '0 0 350 132' : variant === 'hero' ? '0 0 390 250' : '0 0 390 220'}
        preserveAspectRatio={variant === 'thumb' ? 'xMidYMax slice' : 'xMaxYMax slice'}
        aria-hidden="true"
      >
        {variant === 'thumb' && (
          <>
            <path d="M24 132A60 60 0 0 1 144 132" fill="none" stroke={c.arc} strokeWidth="16" strokeLinecap="round" />
            <circle cx="126" cy="90" r="12" fill={c.dot} />
          </>
        )}
        {variant === 'banner' && (
          <>
            <path d="M170 170A90 90 0 0 1 350 170" fill="none" stroke={c.arc} strokeWidth="22" strokeLinecap="round" />
            <circle cx="324" cy="106" r="16" fill={c.dot} />
          </>
        )}
        {variant === 'hero' && (
          <>
            <path d="M60 330A170 170 0 0 1 400 330" fill="none" stroke={c.arc} strokeWidth="40" strokeLinecap="round" />
            <circle cx="350" cy="208" r="26" fill={c.dot} />
            {tone === 'sea' && (
              <path d="M-30 300A110 110 0 0 1 190 300" fill="none" stroke="var(--arc-on-sea-2)" strokeWidth="24" strokeLinecap="round" />
            )}
          </>
        )}
        {variant === 'profile' && (
          <>
            <path d="M90 290A150 150 0 0 1 390 290" fill="none" stroke={c.arc} strokeWidth="40" strokeLinecap="round" />
            <circle cx="346" cy="184" r="24" fill={c.dot} />
          </>
        )}
      </svg>
      {children}
    </div>
  )
}
