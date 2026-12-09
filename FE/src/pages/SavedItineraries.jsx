import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { del, get } from '../api';
import { useAuth } from '../context/AuthContext';

function formatDate(d) {
  if (!d) return '-';
  try {
    return new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
  } catch {
    return d;
  }
}

function formatMoney(value) {
  if (value === null || value === undefined || value === '') return null;
  return `INR ${Number(value).toLocaleString('en-IN')}`;
}

export default function SavedItineraries() {
  const { user } = useAuth();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [openId, setOpenId] = useState(null);

  async function load() {
    setLoading(true);
    setError('');
    try {
      const data = await get(`/saved-itineraries?userId=${encodeURIComponent(user.id)}`);
      setItems(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.message || 'Could not load saved itineraries.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { if (user?.id) load(); }, [user?.id]);

  async function handleDelete(id) {
    if (!confirm('Delete this saved itinerary?')) return;
    try {
      await del(`/saved-itineraries/${id}`);
      setItems((list) => list.filter((item) => item.id !== id));
    } catch (err) {
      alert(err.message || 'Failed to delete saved itinerary');
    }
  }

  return (
    <div className="container page-pad">
      <div className="page-head row-between">
        <div>
          <p className="eyebrow">Saved itineraries</p>
          <h1>Plans worth keeping.</h1>
          <p className="muted">Your saved day-by-day plans, ready whenever you are.</p>
        </div>
        <Link to="/plan" className="btn btn-primary">+ Plan a trip</Link>
      </div>

      {error && <div className="alert alert-error">{error}</div>}
      {loading ? (
        <p className="muted">Loading saved itineraries...</p>
      ) : items.length === 0 ? (
        <div className="card empty-state">
          <h3>Nothing saved yet</h3>
          <p className="muted">Open an itinerary and hit save to keep it here.</p>
          <Link to="/my-trips" className="btn btn-primary">View my trips</Link>
        </div>
      ) : (
        <div className="trip-list">
          {items.map((item) => {
            const days = Array.isArray(item.days) ? item.days : [];
            const budget = item.budget ?? item.meta?.budget;
            const open = openId === item.id;
            return (
              <div className="card saved-card" key={item.id}>
                <div className="trip-card-main">
                  <div className="trip-dest">{item.name || item.destination || 'Saved itinerary'}</div>
                  <div className="muted small">
                    {item.destination ? `${item.destination} - ` : ''}
                    {days.length} day{days.length === 1 ? '' : 's'}
                    {budget ? ` - ${formatMoney(budget)}` : ''}
                    {item.savedAt ? ` - saved ${formatDate(item.savedAt)}` : ''}
                  </div>
                </div>

                {open && days.length > 0 && (
                  <div className="saved-days">
                    {days.map((day) => (
                      <div className="saved-day" key={day.day || day.date || day.title}>
                        <strong>Day {day.day || ''}{day.title ? `: ${day.title}` : ''}</strong>
                        {day.date && <span className="muted small"> {formatDate(day.date)}</span>}
                        {Array.isArray(day.items) && (
                          <ul className="day-items">
                            {day.items.map((line, idx) => <li key={idx}>{line}</li>)}
                          </ul>
                        )}
                      </div>
                    ))}
                  </div>
                )}

                <div className="trip-card-actions">
                  <button className="btn btn-outline btn-sm" onClick={() => setOpenId(open ? null : item.id)}>
                    {open ? 'Hide plan' : 'View'}
                  </button>
                  {item.tripId && (
                    <Link to={`/itinerary/${item.tripId}`} className="btn btn-ghost btn-sm">Open trip</Link>
                  )}
                  <button className="btn btn-danger btn-sm" onClick={() => handleDelete(item.id)}>Delete</button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
