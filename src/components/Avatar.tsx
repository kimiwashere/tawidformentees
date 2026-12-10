import type { ReactNode } from 'react'
import './Avatar.css'

export type AvatarTone = 'mango' | 'sea' | 'neutral' | 'solid'

type AvatarProps = {
  initials: string
  tone?: AvatarTone
  size?: number
  /** 'circle' for people, 'rounded' for communities. */
  shape?: 'circle' | 'rounded'
  /** Ring in the surface colour, for overlapping stacks. */
  ringed?: boolean
  className?: string
}

/** Initials avatar. Decorative: the person's name is always written next to it. */
export function Avatar({ initials, tone = 'mango', size = 40, shape = 'circle', ringed, className }: AvatarProps) {
  const radius = shape === 'circle' ? 999 : Math.round(size * 0.29)
  return (
    <span
      aria-hidden="true"
      className={['avatar', `avatar--${tone}`, ringed && 'avatar--ringed', className].filter(Boolean).join(' ')}
      style={{ width: size, height: size, borderRadius: radius, fontSize: Math.max(7, Math.round(size * 0.34)) }}
    >
      {initials}
    </span>
  )
}

type Person = { initials: string; tone: AvatarTone }

/** Overlapping faces plus a "Kimmy and 5 others…" line. */
export function AvatarStack({
  people,
  children,
  size = 28,
  text = 'sm',
}: {
  people: Person[]
  children: ReactNode
  size?: number
  /** sm = 12px meta line (cards), md = 13px (detail screens). */
  text?: 'sm' | 'md'
}) {
  return (
    <span className={`avatar-stack avatar-stack--${text}`}>
      <span className="avatar-stack__faces">
        {people.map((p, i) => (
          <Avatar key={i} initials={p.initials} tone={p.tone} size={size} ringed />
        ))}
      </span>
      <span>{children}</span>
    </span>
  )
}
