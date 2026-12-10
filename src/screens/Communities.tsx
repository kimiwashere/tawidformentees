import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Avatar, AvatarStack, ChipGroup, Icon, Screen, ScreenContent, TabBar } from '../components'
import { communities, crowd } from '../data/content'
import './discover.css'

const filters = [
  { value: 'all', label: 'All' },
  { value: 'General', label: 'General' },
  { value: 'Hobby', label: 'Hobby' },
  { value: 'Religion', label: 'Religion' },
] as const

type Filter = (typeof filters)[number]['value']

export function Communities() {
  const [filter, setFilter] = useState<Filter>('all')
  const [query, setQuery] = useState('')
  const q = query.trim().toLowerCase()
  const shown = communities.filter(
    (c) => (filter === 'all' || c.category === filter) && (!q || `${c.name} ${c.place} ${c.blurb}`.toLowerCase().includes(q)),
  )

  return (
    <Screen footer={<TabBar />}>
      <ScreenContent gap={14} bottom={0}>
        <h1 className="screen-title">Communities</h1>
        <label className="search-field">
          <Icon name="search" size={20} />
          <span className="visually-hidden">Search communities</span>
          <input type="search" placeholder="Search communities in Kanto" value={query} onChange={(e) => setQuery(e.target.value)} />
        </label>
        <ChipGroup label="Community type" options={filters} value={filter} onChange={setFilter} />
      </ScreenContent>

      <div className="list-body" style={{ gap: 12 }}>
        {shown.map((c) => (
          <Link key={c.id} to={`/communities/${c.id}`} className="card card--lg" style={{ padding: 16, gap: 12 }}>
            <div className="community-card__head">
              <Avatar initials={c.initials} tone={c.tone} size={48} shape="rounded" />
              <span className="community-card__who">
                <h2 className="community-card__name">{c.name}</h2>
                <span className="t-muted" style={{ fontSize: 13, lineHeight: '18px' }}>
                  {c.category} · {c.place}
                </span>
              </span>
              <Icon name="chevronRight" size={20} color="var(--ink-muted)" />
            </div>
            <p className="community-card__blurb">“{c.blurb}”</p>
            <div className="community-card__foot">
              <AvatarStack people={crowd}>{c.members}</AvatarStack>
              <span>{c.lastEvent}</span>
            </div>
          </Link>
        ))}
        {shown.length === 0 && <p className="empty-note">No communities match “{query}” yet.</p>}
      </div>
    </Screen>
  )
}
