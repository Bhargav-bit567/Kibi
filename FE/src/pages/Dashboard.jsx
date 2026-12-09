import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { get } from '../api';
import { useAuth } from '../context/AuthContext';
import { readPreferences } from '../utils/preferences';

function formatDate(d) {
  if (!d) return '-';
  try { return new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }); }
  catch { return d; }
}

export default function Dashboard() {
  const { user } = useAuth();
  const [tripCount, setTripCount] = useState(null);
  const [savedCount, setSavedCount] = useState(null);
  const [recent, setRecent] = useState([]);
  const [prefs, setPrefs] = useState(null);

  useEffect(() => {
    let mounted = true;
    setPrefs(readPreferences(user?.id));
    (async () => {
      try {
        const [trips, saved] = await Promise.all([
          get(`/trips?userId=${encodeURIComponent(user.id)}`),
          get(`/saved-itineraries?userId=${encodeURIComponent(user.id)}`).catch(() => [])
        ]);
        if (mounted) {
          const tripList = Array.isArray(trips) ? trips : [];
          setTripCount(tripList.length);
          setRecent(tripList.slice(-3).reverse());
          setSavedCount(Array.isArray(saved) ? saved.length : 0);
        }
      } catch {
        if (mounted) {
          setTripCount(0);
          setSavedCount(0);
        }
      }
    })();
    return () => { mounted = false; };
  }, [user?.id]);

  return (
    <div className="container page-pad">
      <div className="page-head row-between">
        <div>
          <p className="eyebrow">Dashboard</p>
          <h1>Welcome back, {user?.name?.split(' ')[0] || 'traveler'}.</h1>
          <p className="muted">Here's a quick look at your Kibi account.</p>
        </div>
        {user?.role === 'admin' && <Link to="/admin" className="btn btn-outline btn-sm">Admin panel</Link>}
      </div>

      <div className="grid-4">
        <div className="card stat-card">
          <div className="stat-label">Trips planned</div>
          <div className="stat-value accent-text">{tripCount === null ? '...' : tripCount}</div>
        </div>
        <div className="card stat-card">
          <div className="stat-label">Saved itineraries</div>
          <div className="stat-value accent-text">{savedCount === null ? '...' : savedCount}</div>
        </div>
        <div className="card stat-card">
          <div className="stat-label">Name</div>
          <div className="stat-value small-val">{user?.name}</div>
        </div>
        <div className="card stat-card">
          <div className="stat-label">Email</div>
          <div className="stat-value small-val">{user?.email}</div>
        </div>
      </div>

      <div className="grid-3 section-block">
        <Link to="/plan" className="card feature-card">
          <div className="feature-icon">K</div>
          <h3>Plan a trip</h3>
          <p className="muted">Set your dates and let Kibi build the day-by-day plan.</p>
          <span className="card-link">Start planning &rarr;</span>
        </Link>
        <Link to="/discover" className="card feature-card">
          <div className="feature-icon">K</div>
          <h3>Discover places</h3>
          <p className="muted">Browse destinations by mood, tags, and travel style.</p>
          <span className="card-link">Explore &rarr;</span>
        </Link>
        <Link to="/saved" className="card feature-card">
          <div className="feature-icon">K</div>
          <h3>Saved itineraries</h3>
          <p className="muted">Keep the plans worth revisiting in one calm place.</p>
          <span className="card-link">View saved &rarr;</span>
        </Link>
      </div>

      <div className="section-block">
        <div className="row-between section-block-head">
          <h2>Your travel style</h2>
          <Link to="/onboarding" className="btn btn-ghost btn-sm">Edit preferences</Link>
        </div>
        {prefs ? (
          <div className="card pref-card">
            <div className="detail-row"><span className="muted">Travel style</span><strong>{prefs.travelStyle || 'Not set'}</strong></div>
            <div className="detail-row"><span className="muted">Budget range</span><strong>{prefs.budgetRange || 'Not set'}</strong></div>
            <div className="detail-row">
              <span className="muted">Interests</span>
              <span className="tag-row small-tags">
                {(prefs.interests || []).length
                  ? prefs.interests.map((i) => <span className="chip chip-static" key={i}>{i}</span>)
                  : <span className="muted small">Not set</span>}
              </span>
            </div>
          </div>
        ) : (
          <div className="card empty-state small-empty">
            <p className="muted">Tell Kibi how you like to travel to get better suggestions.</p>
            <Link to="/onboarding" className="btn btn-primary btn-sm">Set preferences</Link>
          </div>
        )}
      </div>

      <div className="section-block">
        <div className="row-between section-block-head">
          <h2>Recent trips</h2>
          <Link to="/my-trips" className="btn btn-ghost btn-sm">View all</Link>
        </div>
        {recent.length === 0 ? (
          <div className="card empty-state small-empty">
            <p className="muted">No trips yet. Plan your first one.</p>
            <Link to="/plan" className="btn btn-primary btn-sm">Plan a trip</Link>
          </div>
        ) : (
          <div className="trip-list">
            {recent.map((t) => (
              <div className="card trip-card" key={t.id}>
                <div className="trip-card-main">
                  <div className="trip-dest">{t.destination}</div>
                  <div className="muted small">{formatDate(t.startDate)} to {formatDate(t.endDate)} - {t.travelStyle}</div>
                </div>
                <div className="trip-card-actions">
                  <Link to={`/trips/${t.id}`} className="btn btn-ghost btn-sm">Details</Link>
                  <Link to={`/itinerary/${t.id}`} className="btn btn-outline btn-sm">Open</Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
