import { Link } from 'react-router-dom';

const highlights = [
  { title: 'Discover places', text: 'Browse curated destinations with the vibe, highlights, and timing at a glance.', to: '/discover' },
  { title: 'Plan in minutes', text: 'Pick dates, budget, and travel style. Kibi shapes a trip around you.', to: '/plan' },
  { title: 'Keep it together', text: 'Your itineraries and saved plans live in one place so you can tweak and go.', to: '/saved' }
];

export default function Home() {
  return (
    <div className="home">
      <section className="hero">
        <div className="container hero-inner">
          <p className="eyebrow">The travel planner that feels like a friend</p>
          <h1 className="hero-title">Plan less. <span className="accent">Travel more.</span></h1>
          <p className="hero-lead">
            Kibi helps you discover destinations, build day-by-day itineraries, and keep every trip in one calm place.
          </p>
          <div className="hero-actions">
            <Link to="/plan" className="btn btn-primary">Plan a trip</Link>
            <Link to="/discover" className="btn btn-outline">Explore destinations</Link>
            <Link to="/about" className="btn btn-ghost">About Kibi</Link>
          </div>
          <div className="hero-stats">
            <div className="stat"><span className="stat-num">50+</span><span className="stat-label">Destinations</span></div>
            <div className="stat"><span className="stat-num">Smart</span><span className="stat-label">Day-by-day plans</span></div>
            <div className="stat"><span className="stat-num">Free</span><span className="stat-label">No clutter, just trips</span></div>
          </div>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="hero-sun" />
          <div className="hero-card-float">
            <div className="float-dest">Goa, India</div>
            <div className="float-meta">5 days - Beach and chill</div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Why kibi</p>
            <h2>Everything you need, nothing you don't.</h2>
          </div>
          <div className="grid-3">
            {highlights.map((h) => (
              <Link to={h.to} className="card feature-card" key={h.title}>
                <div className="feature-icon">K</div>
                <h3>{h.title}</h3>
                <p className="muted">{h.text}</p>
                <span className="card-link">Explore &rarr;</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container cta-banner">
          <div>
            <p className="eyebrow">Ready when you are</p>
            <h2>Your next trip starts with one idea.</h2>
            <p className="muted">Tell Kibi where you want to go. We'll handle the shape of the journey.</p>
          </div>
          <div className="row-gap">
            <Link to="/plan" className="btn btn-primary">Start planning</Link>
            <Link to="/discover" className="btn btn-outline">Browse places</Link>
            <Link to="/about" className="btn btn-ghost">Our story</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
