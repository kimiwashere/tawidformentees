import type { ReactNode } from 'react'
import { Icon, type IconName } from './Icon'
import './InfoList.css'

export type InfoRow = {
  icon: IconName
  /** Small label above (confirm screen) */
  label?: ReactNode
  primary: ReactNode
  /** Muted line below (event detail) */
  secondary?: ReactNode
  action?: ReactNode
}

/** Card of rows, each with a sea-soft icon tile. */
export function InfoList({ rows, dense }: { rows: InfoRow[]; dense?: boolean }) {
  return (
    <ul className={['info-list', dense && 'info-list--dense'].filter(Boolean).join(' ')}>
      {rows.map((r, i) => (
        <li key={i} className="info-list__row">
          <span className="info-list__tile">
            <Icon name={r.icon} size={dense ? 19 : 20} />
          </span>
          <span className="info-list__text">
            {r.label && <span className="info-list__label">{r.label}</span>}
            <span className="info-list__primary">{r.primary}</span>
            {r.secondary && <span className="info-list__secondary">{r.secondary}</span>}
          </span>
          {r.action}
        </li>
      ))}
    </ul>
  )
}
