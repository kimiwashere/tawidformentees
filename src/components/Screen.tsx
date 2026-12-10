import type { ReactNode } from 'react'
import './Screen.css'

type ScreenProps = {
  children: ReactNode
  /** Background: the default shell, brand sea (welcome), or night (calls). */
  tone?: 'shell' | 'sea' | 'night'
  /** Pinned to the bottom: a TabBar or ActionBar. */
  footer?: ReactNode
  /** Pinned to the top, outside the scroll area: e.g. a chat header. */
  header?: ReactNode
  className?: string
}

/** One phone-width app screen. The body scrolls; header and footer stay put. */
export function Screen({ children, tone = 'shell', footer, header, className }: ScreenProps) {
  return (
    <div className={['screen', `screen--${tone}`, className].filter(Boolean).join(' ')}>
      {header}
      <main className="screen__body">{children}</main>
      {footer}
    </div>
  )
}

/** Standard padded content column inside a screen. */
export function ScreenContent({
  children,
  gap = 20,
  top = 56,
  bottom = 28,
  grow,
  className,
}: {
  children: ReactNode
  gap?: number
  top?: number
  bottom?: number
  /** Stretch to fill so a `.push-end` child can sit at the bottom. */
  grow?: boolean
  className?: string
}) {
  return (
    <div
      className={['screen__content', grow && 'screen__content--grow', className].filter(Boolean).join(' ')}
      style={{ gap, paddingTop: `calc(${top}px + env(safe-area-inset-top))`, paddingBottom: bottom }}
    >
      {children}
    </div>
  )
}
