import { useParams } from 'react-router-dom'
import { ActionBar, Avatar, Button, Icon, IconButton, Screen, Tag } from '../components'
import { articles, people } from '../data/content'
import './discover.css'

const covers = [
  'What to prepare before switching to a work visa',
  'How long the switch usually takes',
  'What to do after you receive your new visa',
  'What changes once you’re on a work visa',
]

export function Article() {
  const { id } = useParams()
  const a = articles.find((x) => x.id === id) ?? articles[0]
  const author = people.kimmy

  return (
    <Screen
      footer={
        <ActionBar>
          <span className="action-bar__note">Checked by Tawid staff, Jan 2025. Rules may have changed since.</span>
          <Button to="/chat" size="sm">
            Ask {author.first}
          </Button>
        </ActionBar>
      }
    >
      <div className="page-head" style={{ padding: 'calc(56px + env(safe-area-inset-top)) var(--screen-pad) 0' }}>
        <IconButton to="/forum" icon="back" label="Back" />
        <div className="page-head__actions">
          <IconButton icon="bookmark" label="Save" />
          <IconButton icon="share" label="Share" />
        </div>
      </div>
      <article className="article">
        <span className="article__meta">
          <Tag tone="mango">{a.topic}</Tag>
          {a.minutes} min read
        </span>
        <h1 className="screen-title screen-title--md">
          {a.id === 'before-ofw' ? 'What you need to know before you become an OFW' : a.title}
        </h1>
        <div className="article__author">
          <Avatar initials={author.initials} tone={author.tone} size={40} />
          <div className="article__author-text">
            <span style={{ fontSize: 14, fontWeight: 700 }}>{author.name}</span>
            <span className="t-muted" style={{ fontSize: 12, lineHeight: '16px' }}>
              Product Manager · Tokyo · Updated Jan 2025
            </span>
          </div>
        </div>
        <section className="article__covers" aria-labelledby="covers-title">
          <h2 id="covers-title" className="article__covers-title">
            This article covers
          </h2>
          <ul>
            {covers.map((c) => (
              <li key={c}>
                <Icon name="check" size={18} strokeWidth={2.2} />
                {c}
              </li>
            ))}
          </ul>
        </section>
        <p className="article__p">
          This is a 10-minute guide to preparing for and receiving your work visa as an Overseas Filipino Worker (OFW). The process
          differs a little for direct and agency hires, so this covers what the two have in common.
        </p>
        <h2 className="article__h2">What to prepare before switching</h2>
        <p className="article__p">
          If you thought your company would handle everything and you’d only need to pick up your new residence card, you’d be wrong.
          Here’s what’s on you.
        </p>
      </article>
    </Screen>
  )
}
