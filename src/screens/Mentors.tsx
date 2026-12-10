import { Avatar, Button, Card, Icon, Screen, ScreenContent, Tag } from '../components'
import { mentors } from '../data/content'
import { regionLabel, schoolPhrase, useOnboarding } from '../data/onboarding'
import './onboarding.css'

export function Mentors() {
  const { role, school, region } = useOnboarding()
  const match =
    role === 'student'
      ? `They studied at ${schoolPhrase[school]} in ${regionLabel[region]} too.`
      : `They started out working in ${regionLabel[region]} too.`

  return (
    <Screen>
      <ScreenContent gap={20}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          <p className="t-eyebrow">Matched for you</p>
          <h1 className="screen-title">Meet your mentors</h1>
          <p className="t-muted">{match}</p>
        </div>

        {mentors.map((m, i) => (
          <Card as="article" key={m.person.id} padding={18} gap={14} aria-labelledby={`mentor-${m.person.id}`}>
            <div className="mentor-card__head">
              <Avatar initials={m.person.initials} tone={m.person.tone} size={52} />
              <div className="mentor-card__who">
                <h2 className="mentor-card__name">
                  <span id={`mentor-${m.person.id}`}>{m.person.name}</span>
                  {m.verified && (
                    <Tag tone="sea" size="xs">
                      Verified
                    </Tag>
                  )}
                </h2>
                <span className="mentor-card__role">{m.role}</span>
              </div>
            </div>
            <p className="mentor-card__topic">
              <b>Can talk about</b> · {m.canTalkAbout}
            </p>
            <ul className="mentor-card__facts">
              {m.facts.map((f) => (
                <li key={f.text}>
                  <Icon name={f.icon} size={16} />
                  {f.text}
                </li>
              ))}
            </ul>
            <Button to="/chat" variant={i === 0 ? 'primary' : 'outline'} size="md" block>
              Message {m.person.first}
            </Button>
          </Card>
        ))}

        <Button to="/forum" variant="quiet" block>
          Skip for now
        </Button>
      </ScreenContent>
    </Screen>
  )
}
