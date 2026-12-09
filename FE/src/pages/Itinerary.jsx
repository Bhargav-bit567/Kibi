import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { get } from '../api';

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

const DAY_IDEAS = [
  { title: 'Arrive & settle in', items: ['Check in and freshen up', 'Easy walk around the neighborhood', 'Local dinner to set the mood'] },
  { title: 'Explore the highlights', items: ['Signature landmark or viewpoint', 'A local lunch spot', 'Golden-hour photos and a relaxed evening'] },
  { title: 'Go deeper', items: ['A hidden gem or offbeat experience', 'Try a regional speciality', 'Free time for shopping or a cafe'] },
  { title: 'Adventure / leisure', items: ['An activity that matches your travel style', 'Slow afternoon break', 'Sunset plan'] },
  { title: 'Wrap up & souvenirs', items: ['Brunch at a favourite spot', 'Pick up souvenirs', 'Head out with a full camera roll'] }
];

function buildPlan(trip) {
  const count = daysBetween(trip.startDate, trip.endDate);
  const start = new Date(trip.startDate);
  return Array.from({ length: count }, (_, i) => {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    const template = DAY_IDEAS[i % DAY_IDEAS.length];
    return {
      day: i + 1,
      date: Number.isNaN(d.getTime()) ? null : d.toISOString().slice(0, 10),
      title: i === 0 ? 'Arrive & settle in' : i === count - 1 && count > 1 ? 'Wrap up & head home' : template.title,
      items: template.items
    };
  });
}

export default function Itinerary() {
  const { id } = useParams();
  const [trip, setTrip] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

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

  if (loading) return <div className="container page-pad"><p className="muted">Loading itinerary...</p></div>;
  if (error) return <div className="container page-pad"><div className="alert alert-error">{error}</div><Link to="/my-trips" className="btn btn-outline">Back to my trips</Link></div>;
  if (!trip) return null;

  return (
    <div className="container page-pad">
      <div className="page-head row-between">
        <div>
          <p className="eyebrow">Your itinerary</p>
          <h1>{trip.destination}</h1>
          <p className="muted">
            {formatDate(trip.startDate)} - {formatDate(trip.endDate)} · {plan.length} day{plan.length > 1 ? 's' : ''} · {trip.travelStyle || 'trip'}
            {trip.budget ? ` · Budget ₹${Number(trip.budget).toLocaleString('en-IN')}` : ''}
          </p>
        </div>
        <div className="row-gap">
          <Link to="/plan" className="btn btn-outline btn-sm">Plan another</Link>
          <Link to="/my-trips" className="btn btn-ghost btn-sm">My trips</Link>
        </div>
      </div>

      {trip.notes && <div className="note-box"><strong>Notes:</strong> {trip.notes}</div>}

      <div className="itinerary-list">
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
    </div>
  );
}
