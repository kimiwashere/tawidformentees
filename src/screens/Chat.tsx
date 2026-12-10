import { useState, type FormEvent } from 'react'
import { Button, Icon, IconButton, PersonHeader, Screen } from '../components'
import { initialChat, people, type ChatMessage } from '../data/content'
import './talk.css'

function now() {
  return new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })
}

export function Chat() {
  const mentor = people.kimmy
  const [messages, setMessages] = useState<ChatMessage[]>(initialChat)
  const [draft, setDraft] = useState('')

  function send(e: FormEvent) {
    e.preventDefault()
    const text = draft.trim()
    if (!text) return
    setMessages((m) => [...m, { kind: 'text', from: 'me', text, time: now() }])
    setDraft('')
  }

  return (
    <Screen
      header={
        <PersonHeader
          back="/mentors"
          initials={mentor.initials}
          tone={mentor.tone}
          name={mentor.name}
          subtitle="Mentor · Product Manager, Tokyo"
          action={<IconButton to="/call" icon="video" label="Start video call" tone="soft" />}
        />
      }
      footer={
        <form className="composer" onSubmit={send}>
          <IconButton icon="plus" label="Attach" tone="plain" iconSize={24} />
          <label className="composer__field">
            <span className="visually-hidden">Message</span>
            <input placeholder={`Message ${mentor.first}…`} value={draft} onChange={(e) => setDraft(e.target.value)} />
          </label>
          <IconButton type="submit" icon="send" label="Send" tone="sea" iconSize={20} strokeWidth={2} />
        </form>
      }
    >
      <div className="chat" role="log" aria-label={`Conversation with ${mentor.name}`}>
        <span className="chat__day">Today</span>
        {messages.map((m, i) =>
          m.kind === 'text' ? (
            <div key={i} className={`bubble bubble--${m.from}`}>
              <span className="visually-hidden">{m.from === 'me' ? 'You: ' : `${mentor.first}: `}</span>
              {m.text}
              <div className="bubble__time">
                {m.time}
                {m.read && ' · Read'}
              </div>
            </div>
          ) : (
            <div key={i} className="call-invite">
              <span className="call-invite__title">
                <Icon name="calendar" size={18} />
                {mentor.first} invited you to a call
              </span>
              <span style={{ fontSize: 14, lineHeight: '20px' }}>{m.minutes}-minute video call · free for mentees</span>
              <Button to="/schedule" size="sm" block>
                Pick a time
              </Button>
            </div>
          ),
        )}
      </div>
    </Screen>
  )
}
