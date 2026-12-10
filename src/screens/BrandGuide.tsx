import { AppIcon, Button, Lockup, Mark, Tag } from '../components'
import './BrandGuide.css'

const swatches = [
  { name: 'Sea', hex: '#0F6E6E', note: 'brand, buttons' },
  { name: 'Mango', hex: '#F4A93B', note: 'the traveller' },
  { name: 'Ink', hex: '#12262B', note: 'text' },
  { name: 'Shell', hex: '#FAF6EF', note: 'background', bordered: true },
  { name: 'Sea soft', hex: '#DDEFEC', note: 'your bubbles' },
  { name: 'Mango soft', hex: '#FDEFD3', note: 'tips, events' },
  { name: 'Muted', hex: '#5B6B6E', note: 'meta text' },
  { name: 'Coral', hex: '#C23F27', note: 'deadlines only' },
]

/** The Tawid brand guide, as a page of the app (/brand). */
export function BrandGuide() {
  return (
    <div className="brand">
      <div className="brand__inner">
        <header className="brand__hero">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
              <Mark width={104} />
              <h1 className="brand__title">tawid</h1>
            </div>
            <p className="brand__lede">The digital immigrant network. Someone has already made the crossing — cross together.</p>
          </div>
          <div style={{ maxWidth: 460 }}>
            <p className="brand__kicker">The name</p>
            <p>
              <b>Tawid</b> (TAH-wid) is Tagalog for “to cross over”, as in <i>tawid-dagat</i>, across the sea. The mark is that
              crossing: one arc, and a mango dot already on its way.
            </p>
          </div>
        </header>

        <section className="brand__grid brand__grid--4" aria-label="Logo">
          <figure style={{ margin: 0 }}>
            <div className="brand__tile" style={{ background: '#fff', border: '1px solid #E6DFD3', color: '#12262B' }}>
              <Lockup width={64} arc="#0F6E6E" dot="#F4A93B" fontSize={52} gap={12} />
            </div>
            <figcaption className="brand__caption">Primary lockup, on light</figcaption>
          </figure>
          <figure style={{ margin: 0 }}>
            <div className="brand__tile" style={{ background: '#0F6E6E', color: '#FAF6EF' }}>
              <Lockup width={64} arc="#FAF6EF" dot="#F4A93B" fontSize={52} gap={12} />
            </div>
            <figcaption className="brand__caption">Reversed, on sea</figcaption>
          </figure>
          <figure style={{ margin: 0 }}>
            <div className="brand__tile" style={{ background: '#12262B', color: '#FAF6EF' }}>
              <Lockup width={64} arc="#4FB8B0" dot="#F4B652" fontSize={52} gap={12} />
            </div>
            <figcaption className="brand__caption">Dark mode, “the sea at night”</figcaption>
          </figure>
          <figure style={{ margin: 0 }}>
            <div className="brand__tile" style={{ background: '#FDEFD3' }}>
              <AppIcon size={128} />
            </div>
            <figcaption className="brand__caption">App icon</figcaption>
          </figure>
        </section>

        <div className="brand__grid brand__grid--2">
          <section>
            <h2 className="brand__kicker">Color · 70% shell, 20% ink and sea, 10% mango</h2>
            <div className="swatches">
              {swatches.map((s) => (
                <div key={s.name} className="swatch">
                  <div className="swatch__chip" style={{ background: s.hex, borderBottom: s.bordered ? '1px solid #E6DFD3' : undefined }} />
                  <p className="swatch__name">{s.name}</p>
                  <p className="swatch__note">
                    {s.hex} · {s.note}
                  </p>
                </div>
              ))}
            </div>
          </section>
          <section>
            <h2 className="brand__kicker">Type · Bricolage Grotesque + Plus Jakarta Sans</h2>
            <div className="brand__panel" style={{ gap: 14, padding: '28px 32px' }}>
              <div className="t-display">Welcome to Japan.</div>
              <div className="t-title">Meet your mentors</div>
              <div className="t-heading">Weekly Sunday Hang</div>
              <div style={{ fontSize: 17, lineHeight: '26px' }}>Start with your Certificate of Eligibility. It usually takes 2–3 months.</div>
              <div className="t-muted" style={{ fontSize: 15, lineHeight: '22px' }}>
                Display 48 · Title 28 · Heading 20 · Body 17 / 15 · Label 14 · Caption 12
              </div>
            </div>
          </section>
        </div>

        <div className="brand__grid brand__grid--3">
          <section className="brand__panel">
            <h2 className="brand__kicker" style={{ margin: 0 }}>
              Buttons and chips
            </h2>
            <div className="brand__row">
              <Button size="md">Message Kimmy</Button>
              <Button size="md" variant="secondary">
                Skip for now
              </Button>
            </div>
            <div className="brand__row" style={{ gap: 8 }}>
              <Tag tone="sea" size="md">
                Verified mentor
              </Tag>
              <Tag tone="mango" size="md">
                Visa
              </Tag>
              <Tag tone="ink" size="md">
                Work
              </Tag>
              <Tag tone="outline" size="md">
                Kanto
              </Tag>
            </div>
          </section>
          <section className="brand__panel" style={{ gap: 12 }}>
            <h2 className="brand__kicker" style={{ margin: 0 }}>
              Voice · we sound like
            </h2>
            <p>“Kumusta! Welcome to Japan. Here’s your first week.”</p>
            <p>“This usually takes 2–3 months. Start with your Certificate of Eligibility.”</p>
            <p className="t-muted">Not: “Dear valued user…” or “Unlock your potential abroad!”</p>
          </section>
          <section className="brand__panel brand__panel--sea">
            <h2 className="brand__kicker" style={{ margin: 0, color: '#F4B652' }}>
              Personality
            </h2>
            <p style={{ fontFamily: 'var(--font-display)', fontSize: 24, lineHeight: '30px', fontWeight: 700, letterSpacing: '-0.02em' }}>
              Been there. Steady. Two-homed.
            </p>
            <p style={{ color: '#DDEFEC' }}>
              We talk like the friend who moved two years before you: specific, honest and calm, in Tagalog, Japanese and English the way
              real chats are.
            </p>
          </section>
        </div>
      </div>
    </div>
  )
}
