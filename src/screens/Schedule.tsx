import { useState } from 'react'
import { ActionBar, Button, IconButton, PersonHeader, Screen } from '../components'
import { openSlots, people } from '../data/content'
import './talk.css'

const WEEKDAYS = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT']
const WEEKDAY_LONG = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
const YEAR = 2026
const MONTH = 11 // December, 0-based
const TODAY = 11 // first bookable day; earlier days are past

export function Schedule() {
  const mentor = people.kimmy
  const [day, setDay] = useState(19)
  const [time, setTime] = useState<string | null>('19:00')

  const firstWeekday = new Date(YEAR, MONTH, 1).getDay()
  const daysInMonth = new Date(YEAR, MONTH + 1, 0).getDate()
  const wd = new Date(YEAR, MONTH, day).getDay()
  const slots = openSlots[day] ?? []

  function pickDay(d: number) {
    setDay(d)
    setTime(null)
  }

  return (
    <Screen
      header={
        <PersonHeader back="/chat" initials={mentor.initials} tone={mentor.tone} name={mentor.name} subtitle="Mentor · Product Manager, Tokyo" />
      }
      footer={
        <ActionBar>
          {time ? (
            <Button to="/call" block>
              Schedule with {mentor.first} · {WEEKDAY_LONG[wd].slice(0, 3)} {time}
            </Button>
          ) : (
            <Button block disabled aria-disabled="true" style={{ opacity: 0.5, cursor: 'not-allowed' }}>
              Pick a time
            </Button>
          )}
        </ActionBar>
      }
    >
      <div className="schedule">
        <div>
          <h1 className="t-title" style={{ fontSize: 28, lineHeight: '32px', marginBottom: 4 }}>
            Pick a time
          </h1>
          <p className="t-muted" style={{ fontSize: 14, lineHeight: '20px' }}>
            30-minute video call · times shown in Japan time
          </p>
        </div>

        <div className="card card--lg" style={{ padding: 14 }}>
          <div className="calendar__head">
            <h2 className="calendar__month">December 2026</h2>
            <span className="calendar__nav">
              <IconButton icon="back" label="Previous month" tone="plain" size={36} disabled />
              <IconButton icon="chevronRight" label="Next month" tone="plain" size={36} />
            </span>
          </div>
          <div className="calendar__grid">
            {WEEKDAYS.map((w) => (
              <span key={w} className="calendar__wd" aria-hidden="true">
                {w}
              </span>
            ))}
            {Array.from({ length: firstWeekday }, (_, i) => (
              <span key={`pad-${i}`} />
            ))}
            {Array.from({ length: daysInMonth }, (_, i) => {
              const d = i + 1
              const label = `${WEEKDAY_LONG[new Date(YEAR, MONTH, d).getDay()]}, ${d} December`
              if (openSlots[d]) {
                return (
                  <button
                    key={d}
                    type="button"
                    className="calendar__day"
                    aria-pressed={d === day}
                    aria-label={`${label}, times available`}
                    onClick={() => pickDay(d)}
                  >
                    {d}
                  </button>
                )
              }
              return (
                <span key={d} className={['calendar__day', d < TODAY && 'calendar__day--past'].filter(Boolean).join(' ')} aria-label={`${label}, unavailable`}>
                  {d}
                </span>
              )
            })}
          </div>
        </div>

        <section aria-labelledby="slots-title">
          <h2 id="slots-title" className="slots__title">
            {WEEKDAY_LONG[wd]}, {day} December
          </h2>
          <div className="slots">
            {slots.map((s) => (
              <button key={s} type="button" className="slot" aria-pressed={s === time} onClick={() => setTime(s)}>
                {s}
              </button>
            ))}
          </div>
        </section>
      </div>
    </Screen>
  )
}
