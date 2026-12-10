import { Link } from 'react-router-dom'
import { ActionBar, Avatar, AvatarStack, Button, Card, Cover, DateBadge, Icon, IconButton, Screen } from '../components'
import { crowd } from '../data/content'
import './discover.css'

export function Community() {
  return (
    <Screen
      footer={
        <ActionBar>
          <Button to="/chat" variant="secondary" size="md" style={{ flex: 1 }}>
            Message Kimmy
          </Button>
          <Button size="md" style={{ flex: 1 }}>
            Join community
          </Button>
        </ActionBar>
      }
    >
      <Cover tone="sea-soft" height={220} variant="profile">
        <IconButton to="/communities" icon="back" label="Back" className="hero__btn hero__btn--left" />
        <IconButton icon="more" label="More" className="hero__btn hero__btn--right" />
      </Cover>

      <div className="community">
        <Avatar initials="KC" tone="solid" size={64} shape="rounded" className="community__badge" />
        <div>
          <h1 className="screen-title screen-title--md" style={{ marginBottom: 4 }}>
            Kanto Church
          </h1>
          <span className="t-muted" style={{ fontSize: 14, lineHeight: '20px' }}>
            Catholic · everyone welcome · Shinagawa-ku, Tokyo
          </span>
        </div>
        <AvatarStack people={crowd} text="md">
          Kimmy and 5 others are members
        </AvatarStack>
        <Card radius="md" gap={12}>
          <div className="organizer-note__head">
            <Avatar initials="KC" tone="mango" size={36} />
            <span>
              <span style={{ fontSize: 14, lineHeight: '20px', fontWeight: 700 }}>A note from Kimmy, the organizer</span>
              <span className="t-muted" style={{ fontSize: 12, lineHeight: '16px' }}>
                Organizer since 2023
              </span>
            </span>
          </div>
          <p style={{ fontSize: 15, lineHeight: '23px' }}>
            Hello, friend, and welcome to Japan! If you’re new here and looking for a Catholic community to welcome you, feel free to stop
            by. We’re in Shinagawa-ku.
          </p>
        </Card>
        <Link to="/events/sunday-hang" className="next-event">
          <DateBadge weekday="SUN" day={13} size="sm" />
          <span className="next-event__text">
            <span className="next-event__kicker">Next event</span>
            <span className="next-event__title">Weekly Sunday Hang · 9:00 AM</span>
          </span>
          <Icon name="chevronRight" size={20} />
        </Link>
      </div>
    </Screen>
  )
}
