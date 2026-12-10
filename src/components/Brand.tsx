import './Brand.css'

type MarkProps = {
  width?: number
  arc?: string
  dot?: string
  className?: string
}

/** The Tawid mark: one arc (the crossing) and a mango dot already on its way. */
export function Mark({ width = 40, arc = 'var(--sea)', dot = 'var(--mango)', className }: MarkProps) {
  return (
    <svg viewBox="6 20 52 34" width={width} height={(width * 34) / 52} aria-hidden="true" className={className}>
      <path d="M10 48A22 22 0 0 1 54 48" fill="none" stroke={arc} strokeWidth="8" strokeLinecap="round" />
      <circle cx="47.6" cy="32.4" r="7.5" fill={dot} />
    </svg>
  )
}

type LockupProps = MarkProps & { fontSize?: number; gap?: number }

/** Mark + "tawid" wordmark. */
export function Lockup({ fontSize = 26, gap = 10, ...mark }: LockupProps) {
  return (
    <span className="lockup" style={{ gap }}>
      <Mark {...mark} />
      <span className="lockup__word" style={{ fontSize }}>
        tawid
      </span>
    </span>
  )
}

export function AppIcon({ size = 128 }: { size?: number }) {
  return (
    <svg viewBox="0 0 1024 1024" width={size} height={size} role="img" aria-label="Tawid app icon">
      <rect width="1024" height="1024" rx="228" fill="#0F6E6E" />
      <path d="M272 664A240 240 0 0 1 752 664" fill="none" stroke="#FAF6EF" strokeWidth="84" strokeLinecap="round" />
      <circle cx="681.7" cy="494.3" r="78" fill="#F4A93B" />
    </svg>
  )
}
