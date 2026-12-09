import { Link } from 'react-router-dom';

const values = [
  { title: 'Calm by design', text: 'Travel planning should feel like a deep breath, not another inbox. Kibi keeps every trip tidy and easy to revisit.' },
  { title: 'Built around you', text: 'Your pace, budget, and interests shape the plan. No generic checklists or packed-to-the-minute schedules.' },
  { title: 'A little more human', text: 'We favor local cafes, slow mornings, and the kind of details you remember long after the trip ends.' }
];

export default function About() {
  return (
    <div>
      <section className="section section-soft about-hero">
        <div className="container about-hero-inner">
          <p className="eyebrow">About Kibi</p>
          <h1>A quieter way to plan a trip.</h1>
          <p className="muted about-lead">
            Kibi is a travel planner for people who want the shape of a trip without the noise.
            Discover a place, set your dates, and get a day-by-day plan that leaves room to wander.
          </p>
          <div className="hero-actions">
            <Link to="/discover" className="btn btn-primary">Explore destinations</Link>
            <Link to="/plan" className="btn btn-outline">Plan a trip</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">What we believe</p>
            <h2>Good trips have breathing room.</h2>
          </div>
          <div className="grid-3">
            {values.map((v) => (
              <div className="card feature-card" key={v.title}>
                <div className="feature-icon">K</div>
                <h3>{v.title}</h3>
                <p className="muted">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container cta-banner">
          <div>
            <p className="eyebrow">Start small</p>
            <h2>One idea is enough.</h2>
            <p className="muted">Pick a destination and let Kibi sketch the rest. You can always change the plan.</p>
          </div>
          <Link to="/plan" className="btn btn-primary">Plan your trip</Link>
        </div>
      </section>
    </div>
  );
}
