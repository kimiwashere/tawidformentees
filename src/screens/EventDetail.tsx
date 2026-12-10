import { Link } from 'react-router-dom'
import { ActionBar, Avatar, AvatarStack, Button, Cover, IconButton, InfoList, PictureSlot, Screen, Tag } from '../components'
import { crowd } from '../data/content'
import './discover.css'

export function EventDetail() {
  return (
    <Screen
      footer={
        <ActionBar>
          <span className="price">
            <span className="price__amount">Free</span>
            <span className="price__note">14 spots left this week</span>
          </span>
          <Button size="md">Reserve a spot</Button>
        </ActionBar>
      }
    >
      <Cover tone="sea" height={250} variant="hero">
        <IconButton to="/events" icon="back" label="Back" className="hero__btn hero__btn--left" />
        <IconButton icon="share" label="Share" className="hero__btn hero__btn--right" />
        <span className="hero__tag">
          <Tag tone="mango" size="md">
            Every Sunday · Free
          </Tag>
        </span>
      </Cover>

      <div className="detail">
        <div>
          <h1 className="screen-title screen-title--md">Weekly Sunday Hang</h1>
          <span className="host-line">
            <Avatar initials="KC" tone="sea" size={24} />
            <span>
              Hosted by <Link to="/communities/kanto-church">Kanto Church</Link>
            </span>
          </span>
        </div>
        <InfoList
          dense
          rows={[
            { icon: 'clock', primary: 'Sunday, 9:00 AM – 12:00 PM', secondary: 'Mass 9–10 AM, ministries from 10:15' },
            { icon: 'pin', primary: 'Kanto Church, B1 hall', secondary: 'Shinagawa-ku, Tokyo' },
          ]}
        />
        <AvatarStack people={crowd} text="md">
          Kimmy and 5 others have registered
        </AvatarStack>
        <p className="article__p">
          Our weekly hang-out with the ministries of the Kanto Church community. Mass runs from 9 to 10 AM, then ministry activities
          start at 10:15 AM in B1. Newcomers welcome!
        </p>
        <div className="photo-row">
          <PictureSlot label="Event photo" style={{ flex: 1, height: 110, borderRadius: 14 }} />
          <PictureSlot label="Event photo" style={{ flex: 1, height: 110, borderRadius: 14 }} />
        </div>
      </div>
    </Screen>
  )
}
