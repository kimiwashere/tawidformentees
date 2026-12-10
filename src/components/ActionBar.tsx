import type { ReactNode } from 'react'
import './ActionBar.css'

/** Sticky bottom bar holding a screen's main action. */
export function ActionBar({ children, bordered = true }: { children: ReactNode; bordered?: boolean }) {
  return <div className={['action-bar', bordered && 'action-bar--bordered'].filter(Boolean).join(' ')}>{children}</div>
}
