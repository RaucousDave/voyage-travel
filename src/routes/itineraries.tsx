import { createFileRoute, Link, Outlet } from '@tanstack/react-router'

export const Route = createFileRoute('/itineraries')({
  component: ItinerariesLayout,
})

function ItinerariesLayout() {
  return (
    <main className="section">
      <div className="container">
        <div className="grid grid-2">
          <section className="card card-pad">
            <div className="eyebrow">Itineraries</div>
            <h1 className="title-serif" style={{ fontSize: '2rem', margin: '10px 0 16px' }}>
              Explore itineraries
            </h1>
            <p className="mini-note">
              Pick a route to view the full editorial detail page.
            </p>
            <div className="list" style={{ marginTop: 20 }}>
              <Link className="list-item" to="/itineraries/$slug" params={{ slug: 'amalfi-dream' }}>
                <span>The Amalfi Dream</span>
                <span className="muted">Open</span>
              </Link>
              <Link className="list-item" to="/itineraries/$slug" params={{ slug: 'marrakech-dusk' }}>
                <span>Marrakech at Dusk</span>
                <span className="muted">Open</span>
              </Link>
            </div>
          </section>
          <Outlet />
        </div>
      </div>
    </main>
  )
}
