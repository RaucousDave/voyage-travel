import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/refer')({
  component: ReferPage,
})

function ReferPage() {
  return (
    <main className="section">
      <div className="container">
        <div className="card card-pad">
          <div className="eyebrow">Refer and earn</div>
          <h1 className="title-serif" style={{ fontSize: '2.5rem', margin: '10px 0 12px' }}>
            Share Voyage with a friend
          </h1>
          <p className="mini-note" style={{ maxWidth: 760 }}>
            Give your friends a first trip credit and earn a travel voucher when they complete their first booking.
          </p>
        </div>
      </div>
    </main>
  )
}
