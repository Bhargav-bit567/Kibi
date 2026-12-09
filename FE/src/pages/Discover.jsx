import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { get } from '../api';

const FALLBACK = [
  { id: 'f1', name: 'Goa', country: 'India', image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800&q=80', description: 'Beaches, nightlife, and Portuguese heritage.', tags: ['beach', 'party', 'relax'], rating: 4.6 },
  { id: 'f2', name: 'Manali', country: 'India', image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=800&q=80', description: 'Mountain views, snow, and adventure sports.', tags: ['mountain', 'adventure', 'snow'], rating: 4.7 },
  { id: 'f3', name: 'Kasol', country: 'India', image: 'https://images.unsplash.com/photo-1597074866923-dc0589150358?w=800&q=80', description: 'Parvati valley, cafes, and scenic treks.', tags: ['mountain', 'nature', 'chill'], rating: 4.5 },
  { id: 'f4', name: 'Rishikesh', country: 'India', image: 'https://images.unsplash.com/photo-1609766857326-18c204c2cf31?w=800&q=80', description: 'Yoga capital with rafting and Ganga aarti.', tags: ['spiritual', 'adventure', 'river'], rating: 4.6 },
  { id: 'f5', name: 'Jaipur', country: 'India', image: 'https://images.unsplash.com/photo-1477587458883-47145ed94245?w=800&q=80', description: 'The Pink City of forts, palaces, and bazaars.', tags: ['culture', 'history', 'food'], rating: 4.5 },
  { id: 'f6', name: 'Kerala', country: 'India', image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=800&q=80', description: 'Backwaters, tea hills, and slow coastal mornings.', tags: ['nature', 'relax', 'food'], rating: 4.8 }
];

export default function Discover() {
  const [destinations, setDestinations] = useState([]);
  const [query, setQuery] = useState('');
  const [activeTag, setActiveTag] = useState('all');
  const [loading, setLoading] = useState(true);
  const [notice, setNotice] = useState('');

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const data = await get('/destinations');
        if (mounted) setDestinations(Array.isArray(data) && data.length ? data : FALLBACK);
      } catch {
        if (mounted) {
          setDestinations(FALLBACK);
          setNotice('Showing sample destinations (API not reachable).');
        }
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => { mounted = false; };
  }, []);

  const tags = useMemo(() => {
    const t = new Set();
    destinations.forEach((d) => (d.tags || []).forEach((x) => t.add(x)));
    return ['all', ...Array.from(t)];
  }, [destinations]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return destinations.filter((d) => {
      const name = d.name || '';
      const country = d.country || '';
      const description = d.description || '';
      const matchQ = !q || name.toLowerCase().includes(q) || country.toLowerCase().includes(q) || description.toLowerCase().includes(q);
      const matchTag = activeTag === 'all' || (d.tags || []).includes(activeTag);
      return matchQ && matchTag;
    });
  }, [destinations, query, activeTag]);

  return (
    <div className="container page-pad">
      <div className="page-head">
        <div>
          <p className="eyebrow">Discover</p>
          <h1>Where to next?</h1>
          <p className="muted">Pick a place that matches your mood. Then let Kibi shape the plan.</p>
        </div>
      </div>

      <div className="filters">
        <input
          className="input search-input"
          placeholder="Search destinations..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <div className="tag-row">
          {tags.map((t) => (
            <button key={t} className={`chip ${activeTag === t ? 'chip-active' : ''}`} onClick={() => setActiveTag(t)}>
              {t}
            </button>
          ))}
        </div>
      </div>

      {notice && <div className="notice">{notice}</div>}
      {loading ? (
        <p className="muted">Loading destinations...</p>
      ) : (
        <div className="grid-3 dest-grid">
          {filtered.map((d) => (
            <article className="card dest-card" key={d.id}>
              <div className="dest-img-wrap">
                <img src={d.image} alt={d.name} className="dest-img" loading="lazy" />
                {d.rating && <span className="dest-rating">Rating {d.rating}</span>}
              </div>
              <div className="dest-body">
                <div className="dest-top">
                  <h3>{d.name}</h3>
                  <span className="muted small">{d.country}</span>
                </div>
                <p className="muted small dest-desc">{d.description}</p>
                <div className="tag-row small-tags">
                  {(d.tags || []).slice(0, 3).map((t) => <span className="chip chip-static" key={t}>{t}</span>)}
                </div>
                <Link to={`/plan?destination=${encodeURIComponent(d.name)}`} className="btn btn-outline btn-sm btn-block">
                  Plan this trip
                </Link>
              </div>
            </article>
          ))}
          {filtered.length === 0 && <p className="muted">No destinations match your search.</p>}
        </div>
      )}
    </div>
  );
}
