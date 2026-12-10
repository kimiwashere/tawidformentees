import './DateBadge.css'

/** White calendar tile: weekday in coral over a big day number. */
export function DateBadge({ weekday, day, size = 'md' }: { weekday: string; day: number; size?: 'sm' | 'md' }) {
  return (
    <span className={`date-badge date-badge--${size}`}>
      <span className="date-badge__wd">{weekday}</span>
      <span className="date-badge__day">{day}</span>
    </span>
  )
}
