import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { get } from '../api';
import { useAuth } from '../context/AuthContext';

export default function Dashboard() {
  const { user } = useAuth();
  const [tripCount, setTripCount] = useState(null);
  const [recent, setRecent] = useState([]);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const data = await get(`/trips?userId=${encodeURIComponent(user.id)}`);
        if (mounted && Array.isArray(data)) {
          setTripCount(data.length);
          setRecent(data.slice(-3).reverse());
        }
      } catch {
        if (mounted) setTripCount(0);
      }
    })();
    return () => { mounted = false; };
  }, [user?.id]);

  return (
    <div className="container page-pad">
      <div className="page-head">
        <p className="eyebrow">Dashboard</p>
        <h1>Welcome back, {user?.name?.split(' ')[0] || 'traveler'}.</h1>
        <p className="muted">Here's a quick look at your Kibi account.</p>
      </div>

      <div className="grid-3">
        <div className="card stat-card">
          <div className="stat-label">Name</div>
          <div className="stat-value">{user?.name}</div>
        </div>
        <div className="card stat-card">
          <div className="stat-label">Email</div>
          <div className="stat-value small-val">{user?.email}</div>
        </div>
        <div className="card stat-card">
          <div className="stat-label">Trips planned</div>
          <div className="stat-value accent-text">{tripCount === null ? '...' : tripCount}</div>
        </div>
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
                  <div className="muted small">{t.startDate} to {t.endDate} · {t.travelStyle}</div>
                </div>
                <Link to={`/itinerary/${t.id}`} className="btn btn-outline btn-sm">Open</Link>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
