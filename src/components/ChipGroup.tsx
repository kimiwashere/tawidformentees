import type { ReactNode } from 'react'
import './ChipGroup.css'

type ChipGroupProps<T extends string> = {
  label: string
  options: readonly { value: T; label: ReactNode }[]
  value: T
  onChange: (value: T) => void
  /** 'primary' = dark ink selection (top-level filters); 'secondary' = sea-soft selection (sub-filters). */
  level?: 'primary' | 'secondary'
  /** Visible lead-in like "In Work:". */
  lead?: ReactNode
}

/** Single-select filter chips, exposed as a radio group. */
export function ChipGroup<T extends string>({ label, options, value, onChange, level = 'primary', lead }: ChipGroupProps<T>) {
  return (
    <div className={`chips chips--${level}`} role="radiogroup" aria-label={label}>
      {lead && <span className="chips__lead">{lead}</span>}
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          role="radio"
          aria-checked={o.value === value}
          className="chip"
          onClick={() => onChange(o.value)}
        >
          {o.label}
        </button>
      ))}
    </div>
  )
}
