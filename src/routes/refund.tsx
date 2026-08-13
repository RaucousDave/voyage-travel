import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/refund')({
  component: RefundPage,
})

function RefundPage() {
  return (
    <main className="section">
      <div className="container">
        <div className="card card-pad">
          <div className="eyebrow">Refund & dispute center</div>
          <h1 className="title-serif" style={{ fontSize: '2.5rem', margin: '10px 0 12px' }}>
            Resolve a booking issue
          </h1>
          <p className="mini-note" style={{ maxWidth: 760 }}>
            Submit a claim, review status, and track resolution steps in one place.
          </p>
          <div className="grid grid-2" style={{ marginTop: 24 }}>
            <label className="field">
              <span>Booking reference</span>
              <input placeholder="VYG-10284" />
            </label>
            <label className="field">
              <span>Email</span>
              <input placeholder="name@example.com" />
            </label>
          </div>
        </div>
      </div>
    </main>
  )
}
