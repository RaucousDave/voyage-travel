import { Link, createFileRoute } from '@tanstack/react-router'
import { experiences, heroImage } from '../data'

export const Route = createFileRoute('/')({
  component: HomePage,
})

function HomePage() {
  return (
    <main>
      <section className="hero">
        <div className="hero-media" style={{ backgroundImage: `url(${heroImage})` }} />
        <div className="hero-overlay" />
        <div className="container hero-copy">
          <div className="eyebrow">Modern explorer</div>
          <h1 className="title-serif">Experience a journey someone has truly lived</h1>
          <p>
            Curated itineraries by modern explorers, designed for travelers who want a calmer, more
            editorial way to discover the world.
          </p>
        </div>
      </section>

      <section className="floating-panel">
        <div className="container">
          <div className="card card-pad">
            <div className="tab-row">
              <span className="chip">Explore</span>
              <span className="chip">Flights</span>
              <span className="chip">Stays</span>
              <span className="chip">Concierge</span>
            </div>
            <div className="grid grid-2" style={{ marginTop: 24 }}>
              <div className="stat">
                <strong>12 destinations</strong>
                <span className="muted">Handpicked journeys across coastlines, cities, and quiet retreats.</span>
              </div>
              <div className="stat">
                <strong>Editorial standard</strong>
                <span className="muted">Built like a magazine, organized like a premium travel desk.</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="how-it-works">
        <div className="container">
          <div className="section-tight">
            <div className="eyebrow">How it works</div>
            <h2 className="title-serif" style={{ fontSize: 'clamp(2rem, 3vw, 2.5rem)', margin: '10px 0 0' }}>
              How Voyage Works
            </h2>
          </div>
          <div className="grid grid-2">
            <article className="card card-pad">
              <h3 className="title-serif" style={{ fontSize: '1.5rem', marginTop: 0 }}>
                1. Discover
              </h3>
              <p className="mini-note">Browse routes designed around lived experience, not algorithmic clutter.</p>
            </article>
            <article className="card card-pad">
              <h3 className="title-serif" style={{ fontSize: '1.5rem', marginTop: 0 }}>
                2. Compare
              </h3>
              <p className="mini-note">Review transport, pacing, and daily highlights before you commit.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-tight">
            <div className="eyebrow">Curated experiences</div>
            <h2 className="title-serif" style={{ fontSize: 'clamp(2rem, 3vw, 2.5rem)', margin: '10px 0 0' }}>
              Curated Experiences
            </h2>
          </div>
          <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))' }}>
            {experiences.map((experience) => (
              <Link key={experience.slug} to="/itineraries/$slug" params={{ slug: experience.slug }} className="card hero-card">
                <img src={experience.image} alt={experience.title} style={{ aspectRatio: '4 / 3' }} />
                <div className="card-pad">
                  <div className="tab-row" style={{ marginBottom: 16 }}>
                    {experience.tags.map((tag) => (
                      <span key={tag} className="chip">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h3 className="title-serif" style={{ fontSize: '1.5rem', margin: 0 }}>
                    {experience.title}
                  </h3>
                  <p className="muted" style={{ marginBottom: 0 }}>
                    {experience.region} · {experience.duration} · {experience.price}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="card card-pad">
            <div className="eyebrow">The Voyage Standard</div>
            <h2 className="title-serif" style={{ fontSize: 'clamp(2rem, 3vw, 2.5rem)', margin: '10px 0 12px' }}>
              The Voyage Standard
            </h2>
            <p className="mini-note" style={{ maxWidth: 760 }}>
              Editorial curation, transparent planning, and a gentle interface. Each route in this app maps to
              one of the exported screens in the workspace.
            </p>
          </div>
        </div>
      </section>
    </main>
  )
}
