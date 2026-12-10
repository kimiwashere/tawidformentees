import { useEffect, useState } from 'react'
import { Avatar, IconButton, PictureSlot, Screen } from '../components'
import { people } from '../data/content'
import './talk.css'

function mmss(total: number) {
  const m = Math.floor(total / 60)
  const s = total % 60
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}

export function Call() {
  const mentor = people.kimmy
  const [elapsed, setElapsed] = useState(12 * 60 + 48)
  const [muted, setMuted] = useState(false)
  const [cameraOff, setCameraOff] = useState(false)

  useEffect(() => {
    const t = setInterval(() => setElapsed((e) => e + 1), 1000)
    return () => clearInterval(t)
  }, [])

  return (
    <Screen tone="night">
      <div className="call">
        <svg className="call__arc" viewBox="0 0 390 844" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
          <path d="M-60 760A250 250 0 0 1 440 760" fill="none" stroke="var(--arc-on-sea)" strokeWidth="56" strokeLinecap="round" />
        </svg>
        <Avatar initials={mentor.initials} tone="mango" size={132} className="call__face" />

        <div className="call__top">
          <div className="call__who">
            <h1 className="call__name">{mentor.name}</h1>
            <span className="call__meta">
              <span role="timer" aria-label="Call length">
                {mmss(elapsed)}
              </span>{' '}
              · Shūkatsu tips
            </span>
          </div>
          <PictureSlot
            label={cameraOff ? 'Camera off' : 'You'}
            style={{ width: 100, height: 140, borderRadius: 18, background: '#12262B', border: '2px solid #FAF6EF', color: '#A3B2B3' }}
          />
        </div>

        <div className="call__controls" role="toolbar" aria-label="Call controls">
          <IconButton icon="mic" label="Mute" tone="call" size={60} strokeWidth={2} aria-pressed={muted} onClick={() => setMuted((m) => !m)} />
          <IconButton
            icon="video"
            label="Turn camera off"
            tone="call"
            size={60}
            strokeWidth={2}
            aria-pressed={cameraOff}
            onClick={() => setCameraOff((c) => !c)}
          />
          <IconButton icon="flipCamera" label="Flip camera" tone="call" size={60} strokeWidth={2} />
          <IconButton to="/chat" icon="phone" label="End call" tone="danger" size={60} strokeWidth={2} className="call__end" />
        </div>
      </div>
    </Screen>
  )
}
