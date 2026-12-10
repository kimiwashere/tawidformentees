import type { ReactNode } from 'react'
import { Icon, type IconName } from './Icon'
import './ChoiceList.css'

export type Choice<T extends string> = {
  value: T
  title: ReactNode
  description: ReactNode
  icon: IconName
  disabled?: boolean
  /** Shown in place of the radio for disabled options, e.g. "Soon". */
  badge?: ReactNode
}

type ChoiceListProps<T extends string> = {
  name: string
  label: string
  choices: readonly Choice<T>[]
  value: T | null
  onChange: (value: T) => void
}

/** Big tappable radio cards used through onboarding. Native radios underneath. */
export function ChoiceList<T extends string>({ name, label, choices, value, onChange }: ChoiceListProps<T>) {
  return (
    <fieldset className="choices">
      <legend className="visually-hidden">{label}</legend>
      {choices.map((c) => {
        const checked = c.value === value
        return (
          <label key={c.value} className="choice" data-checked={checked || undefined} data-disabled={c.disabled || undefined}>
            <input
              type="radio"
              className="visually-hidden"
              name={name}
              value={c.value}
              checked={checked}
              disabled={c.disabled}
              onChange={() => onChange(c.value)}
            />
            <span className="choice__tile">
              <Icon name={c.icon} size={22} />
            </span>
            <span className="choice__text">
              <span className="choice__title">{c.title}</span>
              <span className="choice__desc">{c.description}</span>
            </span>
            {c.badge ? (
              <span className="choice__badge">{c.badge}</span>
            ) : (
              <span className="choice__radio" aria-hidden="true">
                {checked && <Icon name="check" size={14} strokeWidth={3} />}
              </span>
            )}
          </label>
        )
      })}
    </fieldset>
  )
}
