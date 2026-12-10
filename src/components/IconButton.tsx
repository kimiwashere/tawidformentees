import type { ComponentProps } from 'react'
import { Link } from 'react-router-dom'
import { Icon, type IconName } from './Icon'
import './IconButton.css'

type Tone = 'raised' | 'soft' | 'sea' | 'plain' | 'call' | 'danger'

type Common = {
  icon: IconName
  /** Accessible name — required, these buttons have no visible text. */
  label: string
  tone?: Tone
  size?: 36 | 44 | 60
  iconSize?: number
  strokeWidth?: number
  className?: string
}

type Props =
  | (Common & { to: string } & Omit<ComponentProps<typeof Link>, 'to' | 'className' | 'children'>)
  | (Common & { to?: undefined } & Omit<ComponentProps<'button'>, 'className' | 'children'>)

/** Round, icon-only button (44px touch target by default). */
export function IconButton(props: Props) {
  const { icon, label, tone = 'raised', size = 44, iconSize, strokeWidth, className, ...rest } = props
  const cls = ['icon-btn', `icon-btn--${tone}`, `icon-btn--${size}`, className].filter(Boolean).join(' ')
  const glyph = <Icon name={icon} size={iconSize ?? (size === 60 ? 26 : size === 36 ? 20 : 22)} strokeWidth={strokeWidth} />

  if ('to' in rest && rest.to !== undefined) {
    return (
      <Link aria-label={label} className={cls} {...rest}>
        {glyph}
      </Link>
    )
  }
  const { type = 'button', ...buttonRest } = rest as ComponentProps<'button'>
  return (
    <button type={type} aria-label={label} className={cls} {...buttonRest}>
      {glyph}
    </button>
  )
}
