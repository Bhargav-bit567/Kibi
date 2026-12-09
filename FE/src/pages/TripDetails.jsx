import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { get, post, put } from '../api';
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

export default function TripDetails() {
  const { id } = useParams();
  const { user } = useAuth();
  const [trip, setTrip] = useState(null);
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [joining, setJoining] = useState(false);
  const [notice, setNotice] = useState('');

  async function load() {
    setLoading(true);
    setError('');
    try {
      const [tripData, requestData] = await Promise.all([
        get(`/trips/${id}`),
        get(`/join-requests?tripId=${encodeURIComponent(id)}`).catch(() => [])
      ]);
      setTrip(tripData);
      setRequests(Array.isArray(requestData) ? requestData : []);
    } catch (err) {
      setError(err.message || 'Could not load this trip.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load(); }, [id]);

  const isOwner = !!(user && trip && trip.userId && trip.userId === user.id);
  const ownRequest = requests.find((r) => r.userId === user?.id);

  async function handleJoin(e) {
    e.preventDefault();
    setNotice('');
    setJoining(true);
    try {
      await post('/join-requests', {
        tripId: id,
        userId: user?.id || null,
        name: user?.name || 'Traveler',
        message: message.trim()
      });
      setMessage('');
      setNotice('Join request sent. The trip owner will review it.');
      await load();
    } catch (err) {
      setNotice(err.message || 'Could not send join request.');
    } finally {
      setJoining(false);
    }
  }

  async function updateRequest(requestId, status) {
    try {
      await put(`/join-requests/${requestId}`, { status });
      await load();
    } catch (err) {
      alert(err.message || 'Could not update join request');
    }
  }

  if (loading) return <div className="container page-pad"><p className="muted">Loading trip details...</p></div>;
  if (error) {
    return (
      <div className="container page-pad">
        <div className="alert alert-error">{error}</div>
        <Link to="/my-trips" className="btn btn-outline">Back to my trips</Link>
      </div>
    );
  }
  if (!trip) return null;

  const pending = requests.filter((r) => r.status === 'pending');

  return (
    <div className="container page-pad">
      <div className="page-head row-between">
        <div>
          <p className="eyebrow">Trip details</p>
          <h1>{trip.destination}</h1>
          <p className="muted">
            {formatDate(trip.startDate)} to {formatDate(trip.endDate)}
            {trip.travelStyle ? ` - ${trip.travelStyle}` : ''}
            {trip.travelers ? ` - ${trip.travelers} traveler${Number(trip.travelers) === 1 ? '' : 's'}` : ''}
            {trip.budget ? ` - ${formatMoney(trip.budget)}` : ''}
          </p>
        </div>
        <div className="row-gap">
          <Link to={`/itinerary/${trip.id}`} className="btn btn-outline btn-sm">View itinerary</Link>
          <Link to="/my-trips" className="btn btn-ghost btn-sm">My trips</Link>
        </div>
      </div>

      {notice && <div className="notice">{notice}</div>}

      <div className="detail-grid">
        <div className="card detail-card">
          <h3>The basics</h3>
          <div className="detail-row"><span className="muted">Destination</span><strong>{trip.destination}</strong></div>
          <div className="detail-row"><span className="muted">Dates</span><strong>{formatDate(trip.startDate)} - {formatDate(trip.endDate)}</strong></div>
          <div className="detail-row"><span className="muted">Travelers</span><strong>{trip.travelers || 1}</strong></div>
          <div className="detail-row"><span className="muted">Travel style</span><strong>{trip.travelStyle || 'solo'}</strong></div>
          <div className="detail-row"><span className="muted">Budget</span><strong>{formatMoney(trip.budget) || 'Not set'}</strong></div>
          <div className="detail-row"><span className="muted">Status</span><span className={`badge badge-${trip.status || 'planned'}`}>{trip.status || 'planned'}</span></div>
          {trip.notes && <div className="note-box detail-notes"><strong>Notes:</strong> {trip.notes}</div>}
        </div>

        <div className="card detail-card">
          <h3>{isOwner ? 'Join requests' : 'Join this trip'}</h3>
          {isOwner ? (
            <>
              <p className="muted small">{pending.length ? `${pending.length} request${pending.length === 1 ? '' : 's'} waiting for you.` : 'No pending requests right now.'}</p>
              <div className="request-list">
                {requests.length === 0 && <p className="muted small">No one has requested to join yet.</p>}
                {requests.map((r) => (
                  <div className="request-item" key={r.id}>
                    <div>
                      <strong>{r.name || 'Traveler'}</strong>
                      <span className={`badge badge-${r.status || 'pending'}`}>{r.status || 'pending'}</span>
                      {r.message && <p className="muted small request-message">{r.message}</p>}
                      <div className="muted small">Requested {formatDate(r.createdAt)}</div>
                    </div>
                    {r.status === 'pending' && (
                      <div className="row-gap">
                        <button className="btn btn-primary btn-sm" onClick={() => updateRequest(r.id, 'approved')}>Approve</button>
                        <button className="btn btn-danger btn-sm" onClick={() => updateRequest(r.id, 'rejected')}>Reject</button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </>
          ) : ownRequest ? (
            <div>
              <p className="muted">You already sent a request for this trip.</p>
              <span className={`badge badge-${ownRequest.status || 'pending'}`}>{ownRequest.status || 'pending'}</span>
              {ownRequest.message && <p className="muted small request-message">"{ownRequest.message}"</p>}
            </div>
          ) : (
            <form onSubmit={handleJoin} className="join-form">
              <p className="muted small">Ask the owner if you can come along. They will see your name and message.</p>
              <label className="field">
                <span>Message (optional)</span>
                <textarea
                  className="input"
                  rows="3"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Hi! I'd love to join this trip."
                />
              </label>
              <button className="btn btn-primary btn-block" type="submit" disabled={joining}>
                {joining ? 'Sending request...' : 'Request to join'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
