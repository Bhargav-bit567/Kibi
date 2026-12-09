import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { get, post } from '../api';
import { useAuth } from '../context/AuthContext';

function daysBetween(start, end) {
  const s = new Date(start);
  const e = new Date(end);
  if (Number.isNaN(s.getTime()) || Number.isNaN(e.getTime())) return 1;
  const diff = Math.round((e - s) / (1000 * 60 * 60 * 24));
  return Math.max(1, diff + 1);
}

function formatDate(d) {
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

const DAY_IDEAS = [
  { title: 'Arrive and settle in', items: ['Check in and freshen up', 'Easy walk around the neighborhood', 'Local dinner to set the mood'] },
  { title: 'Explore the highlights', items: ['Signature landmark or viewpoint', 'A local lunch spot', 'Golden-hour photos and a relaxed evening'] },
  { title: 'Go deeper', items: ['A hidden gem or offbeat experience', 'Try a regional speciality', 'Free time for shopping or a cafe'] },
  { title: 'Adventure and leisure', items: ['An activity that matches your travel style', 'Slow afternoon break', 'Sunset plan'] },
  { title: 'Wrap up and souvenirs', items: ['Brunch at a favorite spot', 'Pick up souvenirs', 'Head out with a full camera roll'] }
];

function buildPlan(trip) {
  const count = daysBetween(trip.startDate, trip.endDate);
  const start = new Date(trip.startDate);
  const place = trip.destination || 'your destination';

  return Array.from({ length: count }, (_, i) => {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    const template = DAY_IDEAS[Math.min(i, DAY_IDEAS.length - 1)];
    const isFirst = i === 0;
    const isLast = i === count - 1 && count > 1;

    return {
      day: i + 1,
      date: Number.isNaN(d.getTime()) ? null : d.toISOString().slice(0, 10),
      title: isFirst ? `Arrive in ${place}` : isLast ? 'Wrap up and head home' : template.title,
      items: isFirst
        ? [`Check in around ${place}`, 'Easy walk around the neighborhood', 'Local dinner to set the mood']
        : isLast
          ? ['Brunch at a favorite spot', 'Pick up souvenirs', 'Head out with a full camera roll']
          : template.items
    };
  });
}

export default function Itinerary() {
  const { id } = useParams();
  const { user } = useAuth();
  const [trip, setTrip] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState('');
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const data = await get(`/trips/${id}`);
        if (mounted) setTrip(data);
      } catch (err) {
        if (mounted) setError(err.message || 'Could not load trip.');
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => { mounted = false; };
  }, [id]);

  const plan = useMemo(() => (trip ? buildPlan(trip) : []), [trip]);

  async function handleSave() {
    if (!trip || !user?.id) return;
    setSaving(true);
    setNotice('');
    try {
      await post('/saved-itineraries', {
        userId: user.id,
        tripId: trip.id,
        destination: trip.destination,
        days: plan,
        budget: trip.budget ?? null,
        savedAt: new Date().toISOString(),
        name: `${trip.destination} itinerary`
      });
      setSaved(true);
      setNotice('Itinerary saved. You can find it under Saved itineraries.');
    } catch (err) {
      setNotice(err.message || 'Could not save this itinerary.');
    } finally {
      setSaving(false);
    }
  }

  if (loading) return <div className="container page-pad"><p className="muted">Loading itinerary...</p></div>;
  if (error) return <div className="container page-pad"><div className="alert alert-error">{error}</div><Link to="/my-trips" className="btn btn-outline">Back to my trips</Link></div>;
  if (!trip) return null;

  const travelers = Number(trip.travelers) || 1;
  const budget = Number(trip.budget) || 0;
  const perPerson = budget ? Math.round(budget / travelers) : null;
  const perDay = budget ? Math.round(budget / plan.length) : null;

  return (
    <div className="container page-pad">
      <div className="page-head row-between">
        <div>
          <p className="eyebrow">Your itinerary</p>
          <h1>{trip.destination}</h1>
          <p className="muted">
            {formatDate(trip.startDate)} - {formatDate(trip.endDate)} - {plan.length} day{plan.length > 1 ? 's' : ''} - {trip.travelStyle || 'trip'}
            {trip.budget ? ` - Budget ${formatMoney(trip.budget)}` : ''}
          </p>
        </div>
        <div className="row-gap">
          <button className="btn btn-primary btn-sm" onClick={handleSave} disabled={saving || saved}>
            {saving ? 'Saving...' : saved ? 'Saved' : 'Save itinerary'}
          </button>
          <Link to="/saved" className="btn btn-outline btn-sm">View saved</Link>
          <Link to="/my-trips" className="btn btn-ghost btn-sm">My trips</Link>
        </div>
      </div>

      {notice && <div className="notice">{notice}</div>}

      {trip.notes && <div className="note-box"><strong>Notes:</strong> {trip.notes}</div>}

      <div className="card budget-summary">
        <div>
          <div className="stat-label">Total budget</div>
          <div className="stat-value accent-text">{formatMoney(trip.budget) || 'Not set'}</div>
        </div>
        <div>
          <div className="stat-label">Per traveler</div>
          <div className="stat-value">{perPerson === null ? '-' : formatMoney(perPerson)}</div>
        </div>
        <div>
          <div className="stat-label">Per day</div>
          <div className="stat-value">{perDay === null ? '-' : formatMoney(perDay)}</div>
        </div>
        <div>
          <div className="stat-label">Travelers</div>
          <div className="stat-value">{travelers}</div>
        </div>
      </div>

      <div className="itinerary-list section-block">
        {plan.map((day) => (
          <div className="card day-card" key={day.day}>
            <div className="day-badge">Day {day.day}</div>
            <div className="day-body">
              <div className="day-head">
                <h3>{day.title}</h3>
                {day.date && <span className="muted small">{formatDate(day.date)}</span>}
              </div>
              <ul className="day-items">
                {day.items.map((item, idx) => <li key={idx}>{item}</li>)}
              </ul>
            </div>
          </div>
        ))}
      </div>

      <div className="row-gap section-block">
        <Link to="/plan" className="btn btn-outline btn-sm">Plan another</Link>
        <Link to={`/trips/${trip.id}`} className="btn btn-ghost btn-sm">Trip details</Link>
      </div>
    </div>
  );
}
