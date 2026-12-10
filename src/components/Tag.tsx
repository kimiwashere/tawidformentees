import type { ReactNode } from 'react'
import './Tag.css'

export type TagTone = 'sea' | 'mango' | 'ink' | 'outline' | 'raised-sea' | 'raised-mango' | 'muted'

/** Small pill label: topics, "Verified", "Soon". Not interactive. */
export function Tag({ tone = 'mango', size = 'sm', children }: { tone?: TagTone; size?: 'xs' | 'sm' | 'md'; children: ReactNode }) {
  return <span className={`tag tag--${tone} tag--${size}`}>{children}</span>
}
