import type { CSSProperties } from 'react'

/** Placeholder where a real photo goes. */
export function PictureSlot({ label, style }: { label: string; style?: CSSProperties }) {
  return (
    <div
      role="img"
      aria-label={`${label} placeholder`}
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'var(--surface-placeholder)',
        color: 'var(--ink-muted)',
        fontSize: 12,
        ...style,
      }}
    >
      {label}
    </div>
  )
}
