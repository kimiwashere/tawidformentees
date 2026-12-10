import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Avatar, ChipGroup, Cover, IconButton, Screen, ScreenContent, TabBar, Tag } from '../components'
import { articles } from '../data/content'
import './discover.css'

const sections = [
  { value: 'general', label: 'General' },
  { value: 'university', label: 'University' },
  { value: 'work', label: 'Work' },
] as const

const workTopics = [
  { value: 'visa', label: 'Visa' },
  { value: 'jobs', label: 'Job hunting (就職)' },
] as const

type Section = (typeof sections)[number]['value']
type Topic = (typeof workTopics)[number]['value']

export function Forum() {
  const [section, setSection] = useState<Section>('work')
  const [topic, setTopic] = useState<Topic>('visa')
  const shown = section === 'work' && topic === 'visa' ? articles : []

  return (
    <Screen footer={<TabBar />}>
      <ScreenContent gap={16} bottom={0}>
        <div className="page-head">
          <h1 className="screen-title">Forum</h1>
          <div className="page-head__actions">
            <IconButton icon="search" label="Search" />
            <IconButton icon="bell" label="Notifications" />
          </div>
        </div>
        <ChipGroup label="Forum section" options={sections} value={section} onChange={setSection} />
        {section === 'work' && (
          <ChipGroup label="Work topic" level="secondary" lead="In Work:" options={workTopics} value={topic} onChange={setTopic} />
        )}
      </ScreenContent>

      <div className="article-grid">
        {shown.map((a) => (
          <Link key={a.id} to={`/forum/${a.id}`} className="card card--md article-card">
            <Cover tone={a.cover} height={112}>
              <span className="article-card__tag">
                <Tag tone="mango" size="xs">
                  {a.topic}
                </Tag>
              </span>
            </Cover>
            <div className="article-card__body">
              <h2 className="article-card__title">{a.title}</h2>
              <span className="byline">
                <Avatar initials={a.author.initials} tone={a.author.tone} size={22} />
                {a.author.name} · {a.minutes} min
              </span>
            </div>
          </Link>
        ))}
        {shown.length === 0 && <p className="empty-note">No posts here yet. Ask a mentor while we fill this up.</p>}
      </div>
    </Screen>
  )
}
