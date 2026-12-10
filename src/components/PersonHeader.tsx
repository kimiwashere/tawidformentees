import type { ReactNode } from 'react'
import { Avatar, type AvatarTone } from './Avatar'
import { IconButton } from './IconButton'
import './PersonHeader.css'

/** White top bar for one-to-one screens: back, avatar, name and role. */
export function PersonHeader({
  back,
  initials,
  tone,
  name,
  subtitle,
  action,
}: {
  back: string
  initials: string
  tone: AvatarTone
  name: string
  subtitle: string
  action?: ReactNode
}) {
  return (
    <header className="person-header">
      <IconButton to={back} icon="back" label="Back" />
      <Avatar initials={initials} tone={tone} size={42} />
      <span className="person-header__text">
        <span className="person-header__name">{name}</span>
        <span className="person-header__sub">{subtitle}</span>
      </span>
      {action}
    </header>
  )
}
