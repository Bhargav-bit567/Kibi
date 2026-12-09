import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { get, del } from '../api';
import { useAuth } from '../context/AuthContext';

function formatDate(d) {
  if (!d) return '-';
  try { return new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }); }
  catch { return d; }
}

function formatMoney(value) {
  if (value === null || value === undefined || value === '') return null;
  return `INR ${Number(value).toLocaleString('en-IN')}`;
}

export default function MyTrips() {
  const { user } = useAuth();
  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  async function load() {
    setLoading(true);
    setError('');
    try {
      const data = await get(`/trips?userId=${encodeURIComponent(user.id)}`);
      setTrips(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.message || 'Could not load trips.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { if (user?.id) load(); }, [user?.id]);

  async function handleDelete(id) {
    if (!confirm('Delete this trip?')) return;
    try {
      await del(`/trips/${id}`);
      setTrips((t) => t.filter((x) => x.id !== id));
    } catch (err) {
      alert(err.message || 'Failed to delete trip');
    }
  }

  return (
    <div className="container page-pad">
      <div className="page-head row-between">
        <div>
          <p className="eyebrow">My trips</p>
          <h1>Your saved plans.</h1>
          <p className="muted">All your trips in one place. Pick one up or start fresh.</p>
        </div>
        <div className="row-gap">
          <Link to="/saved" className="btn btn-outline">Saved itineraries</Link>
          <Link to="/plan" className="btn btn-primary">+ Plan a trip</Link>
        </div>
      </div>

      {error && <div className="alert alert-error">{error}</div>}
      {loading ? (
        <p className="muted">Loading your trips...</p>
      ) : trips.length === 0 ? (
        <div className="card empty-state">
          <h3>No trips yet</h3>
          <p className="muted">Your next adventure is one plan away.</p>
          <Link to="/plan" className="btn btn-primary">Plan your first trip</Link>
        </div>
      ) : (
        <div className="trip-list">
          {trips.map((t) => (
            <div className="card trip-card" key={t.id}>
              <div className="trip-card-main">
                <div className="trip-dest">{t.destination}</div>
                <div className="muted small">
                  {formatDate(t.startDate)} - {formatDate(t.endDate)} - {t.travelStyle || 'trip'}
                  {t.budget ? ` - ${formatMoney(t.budget)}` : ''}
                </div>
                {t.notes && <div className="muted small trip-notes">{t.notes}</div>}
              </div>
              <div className="trip-card-actions">
                <Link to={`/trips/${t.id}`} className="btn btn-ghost btn-sm">Details</Link>
                <Link to={`/itinerary/${t.id}`} className="btn btn-outline btn-sm">View</Link>
                <button className="btn btn-danger btn-sm" onClick={() => handleDelete(t.id)}>Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
