import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/visa')({
  component: VisaPage,
})

function VisaPage() {
  return (
    <main className="section">
      <div className="container">
        <div className="card card-pad">
          <div className="eyebrow">Visa requirements</div>
          <h1 className="title-serif" style={{ fontSize: '2.5rem', margin: '10px 0 12px' }}>
            Check entry requirements before you book
          </h1>
          <p className="mini-note" style={{ maxWidth: 760 }}>
            Review passport validity, transit rules, and destination-specific documentation in advance.
          </p>
        </div>
      </div>
    </main>
  )
}
