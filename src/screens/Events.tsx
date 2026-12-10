import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AvatarStack, ChipGroup, Cover, DateBadge, Icon, IconButton, Screen, ScreenContent, TabBar, Tag } from '../components'
import { events } from '../data/content'
import './discover.css'

const filters = [
  { value: 'week', label: 'This week' },
  { value: 'free', label: 'Free' },
  { value: 'faith', label: 'Faith' },
  { value: 'career', label: 'Career' },
] as const

type Filter = (typeof filters)[number]['value']

export function Events() {
  const [filter, setFilter] = useState<Filter>('week')
  const shown = events.filter((e) =>
    filter === 'faith' ? e.category === 'Faith' : filter === 'career' ? e.category === 'Career' : true,
  )

  return (
    <Screen footer={<TabBar />}>
      <ScreenContent gap={14} bottom={0}>
        <div className="page-head page-head--end">
          <div>
            <p className="page-head__kicker">Near you in Kanto</p>
            <h1 className="screen-title">Events</h1>
          </div>
          <IconButton icon="calendar" label="Calendar view" />
        </div>
        <ChipGroup label="Filter events" options={filters} value={filter} onChange={setFilter} />
      </ScreenContent>

      <div className="list-body">
        {shown.map((e) => (
          <Link key={e.id} to={`/events/${e.id}`} className="card card--lg event-card">
            <Cover tone={e.cover} height={132} variant="banner">
              <span className="event-card__date">
                <DateBadge weekday={e.weekday} day={e.day} />
              </span>
              <span className="event-card__tag">
                <Tag tone={e.category === 'Faith' ? 'raised-sea' : 'raised-mango'}>{e.category}</Tag>
              </span>
            </Cover>
            <div className="event-card__body">
              <h2 className="event-card__title">{e.title}</h2>
              <span className="t-muted" style={{ fontSize: 13, lineHeight: '18px' }}>
                Organized by {e.organizer}
              </span>
              <span className="event-card__when">
                <Icon name="clock" size={16} />
                {e.when}
              </span>
              <AvatarStack people={e.attendees}>{e.going}</AvatarStack>
            </div>
          </Link>
        ))}
      </div>
    </Screen>
  )
}
