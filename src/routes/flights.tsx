import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/flights")({
  component: FlightsPage,
});

function FlightsPage() {
  return (
    <main className="section">
      <div className="container page-grid">
        <aside className="sidebar card card-pad">
          <div className="eyebrow">Filters</div>
          <h1
            className="title-serif"
            style={{ fontSize: "2rem", margin: "10px 0 20px" }}
          >
            Flights
          </h1>
          <div className="list">
            <div className="list-item">
              <span>Nonstop</span>
              <span className="muted">$850+</span>
            </div>
            <div className="list-item">
              <span>1 stop</span>
              <span className="muted">$620+</span>
            </div>
            <div className="list-item">
              <span>British Airways</span>
              <span className="muted">Open</span>
            </div>
            <div className="list-item">
              <span>Virgin Atlantic</span>
              <span className="muted">Selected</span>
            </div>
          </div>
        </aside>

        <section className="grid" style={{ gap: 24 }}>
          <div className="card card-pad">
            <div className="eyebrow">Price trends</div>
            <h2
              className="title-serif"
              style={{ fontSize: "2rem", margin: "10px 0 0" }}
            >
              NYC to LHR
            </h2>
            <p className="mini-note">Oct 12 to Oct 26 · 2 adults · Economy</p>
          </div>

          <div className="grid grid-2">
            {[
              ["Virgin Atlantic", "$812", "Nonstop", "10h 45m"],
              ["British Airways", "$865", "1 stop", "12h 05m"],
              ["Delta", "$893", "1 stop", "12h 40m"],
              ["JetBlue", "$921", "Nonstop", "11h 10m"],
            ].map(([airline, price, stops, duration]) => (
              <article key={airline} className="card card-pad">
                <div className="eyebrow">{stops}</div>
                <h3
                  className="title-serif"
                  style={{ fontSize: "1.5rem", margin: "10px 0 8px" }}
                >
                  {airline}
                </h3>
                <p className="muted" style={{ margin: 0 }}>
                  {duration}
                </p>
                <p
                  className="title-serif"
                  style={{ fontSize: "1.75rem", marginBottom: 0 }}
                >
                  {price}
                </p>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
