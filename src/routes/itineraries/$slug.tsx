import { createFileRoute, notFound } from '@tanstack/react-router'
import { experiences } from '../../data'

export const Route = createFileRoute('/itineraries/$slug')({
  component: ItineraryDetailPage,
  loader: ({ params }) => {
    const experience = experiences.find((item) => item.slug === params.slug)
    if (!experience) {
      throw notFound()
    }
    return experience
  },
})

function ItineraryDetailPage() {
  const experience = Route.useLoaderData()

  return (
    <article className="card hero-card">
      <img src={experience.image} alt={experience.title} style={{ aspectRatio: '16 / 9' }} />
      <div className="card-pad">
        <div className="tab-row" style={{ marginBottom: 16 }}>
          {experience.tags.map((tag) => (
            <span key={tag} className="chip">
              {tag}
            </span>
          ))}
        </div>
        <h1 className="title-serif" style={{ fontSize: '2.5rem', margin: '0 0 12px' }}>
          {experience.title}
        </h1>
        <p className="mini-note" style={{ maxWidth: 760 }}>
          A cinematic itinerary across {experience.region}, with soft pacing, culinary stops, and a clear
          day-by-day structure.
        </p>

        <div className="grid grid-2" style={{ marginTop: 24 }}>
          <section className="card card-pad" style={{ boxShadow: 'none' }}>
            <div className="eyebrow">Day 1</div>
            <h2 className="title-serif" style={{ fontSize: '1.5rem', margin: '10px 0 8px' }}>
              Arrival and settle in
            </h2>
            <p className="mini-note">Private transfer, welcome dinner, and an evening walk through the old quarter.</p>
          </section>
          <section className="card card-pad" style={{ boxShadow: 'none' }}>
            <div className="eyebrow">Day 2</div>
            <h2 className="title-serif" style={{ fontSize: '1.5rem', margin: '10px 0 8px' }}>
              Coast and cuisine
            </h2>
            <p className="mini-note">Clifftop breakfast, vineyard lunch, and a boat excursion at golden hour.</p>
          </section>
        </div>
      </div>
    </article>
  )
}
