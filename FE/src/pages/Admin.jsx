import { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import { del, get, put } from '../api';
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
  if (value === null || value === undefined || value === '') return '-';
  return `INR ${Number(value).toLocaleString('en-IN')}`;
}

export default function Admin() {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [trips, setTrips] = useState([]);
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  async function load() {
    setLoading(true);
    setError('');
    try {
      const [statsData, usersData, tripsData, requestsData] = await Promise.all([
        get('/admin/stats'),
        get('/users'),
        get('/trips'),
        get('/join-requests')
      ]);
      setStats(statsData || null);
      setUsers(Array.isArray(usersData) ? usersData : []);
      setTrips(Array.isArray(tripsData) ? tripsData : []);
      setRequests(Array.isArray(requestsData) ? requestsData : []);
    } catch (err) {
      setError(err.message || 'Could not load admin data.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (user?.role === 'admin') load();
    else setLoading(false);
  }, [user?.role]);

  if (!user || user.role !== 'admin') {
    return <Navigate to="/dashboard" replace />;
  }

  async function deleteUser(target) {
    if (target.id === user.id) return alert("You can't delete your own account.");
    if (!confirm(`Delete ${target.name || target.email}? This cannot be undone.`)) return;
    try {
      await del(`/users/${target.id}`);
      await load();
    } catch (err) {
      alert(err.message || 'Failed to delete user');
    }
  }

  async function deleteTrip(trip) {
    if (!confirm(`Delete the trip to ${trip.destination}?`)) return;
    try {
      await del(`/trips/${trip.id}`);
      await load();
    } catch (err) {
      alert(err.message || 'Failed to delete trip');
    }
  }

  async function updateRequest(request, status) {
    try {
      await put(`/join-requests/${request.id}`, { status });
      await load();
    } catch (err) {
      alert(err.message || 'Failed to update request');
    }
  }

  const pendingCount = requests.filter((r) => r.status === 'pending').length;

  return (
    <div className="container page-pad">
      <div className="page-head row-between">
        <div>
          <p className="eyebrow">Admin</p>
          <h1>Kibi control room.</h1>
          <p className="muted">Manage users, trips, and join requests from one place.</p>
        </div>
        <button className="btn btn-outline btn-sm" onClick={load} disabled={loading}>
          {loading ? 'Refreshing...' : 'Refresh'}
        </button>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      <div className="grid-4">
        <div className="card stat-card">
          <div className="stat-label">Users</div>
          <div className="stat-value accent-text">{stats?.users ?? users.length}</div>
        </div>
        <div className="card stat-card">
          <div className="stat-label">Trips</div>
          <div className="stat-value accent-text">{stats?.trips ?? trips.length}</div>
        </div>
        <div className="card stat-card">
          <div className="stat-label">Saved itineraries</div>
          <div className="stat-value accent-text">{stats?.savedItineraries ?? '-'}</div>
        </div>
        <div className="card stat-card">
          <div className="stat-label">Pending requests</div>
          <div className="stat-value accent-text">{pendingCount}</div>
        </div>
      </div>

      {loading ? (
        <p className="muted section-block">Loading admin data...</p>
      ) : (
        <>
          <div className="section-block">
            <div className="section-block-head">
              <h2>Users</h2>
              <p className="muted small">{users.length} registered</p>
            </div>
            {users.length === 0 ? (
              <div className="card empty-state small-empty"><p className="muted">No users yet.</p></div>
            ) : (
              <div className="table-wrap card">
                <table className="table">
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Role</th>
                      <th>Status</th>
                      <th>Joined</th>
                      <th></th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((u) => (
                      <tr key={u.id}>
                        <td>{u.name || '-'}</td>
                        <td>{u.email}</td>
                        <td><span className={`badge badge-${u.role || 'user'}`}>{u.role || 'user'}</span></td>
                        <td><span className={`badge badge-${u.status || 'active'}`}>{u.status || 'active'}</span></td>
                        <td>{formatDate(u.createdAt)}</td>
                        <td className="table-actions">
                          <button
                            className="btn btn-danger btn-sm"
                            onClick={() => deleteUser(u)}
                            disabled={u.id === user.id}
                            title={u.id === user.id ? "You can't delete your own account" : 'Delete user'}
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          <div className="section-block">
            <div className="section-block-head">
              <h2>Trips</h2>
              <p className="muted small">{trips.length} planned</p>
            </div>
            {trips.length === 0 ? (
              <div className="card empty-state small-empty"><p className="muted">No trips yet.</p></div>
            ) : (
              <div className="table-wrap card">
                <table className="table">
                  <thead>
                    <tr>
                      <th>Destination</th>
                      <th>User</th>
                      <th>Dates</th>
                      <th>Budget</th>
                      <th>Status</th>
                      <th></th>
                    </tr>
                  </thead>
                  <tbody>
                    {trips.map((t) => {
                      const owner = users.find((u) => u.id === t.userId);
                      return (
                        <tr key={t.id}>
                          <td><strong>{t.destination}</strong></td>
                          <td>{owner ? (owner.name || owner.email) : (t.userId || 'Guest')}</td>
                          <td>{formatDate(t.startDate)} - {formatDate(t.endDate)}</td>
                          <td>{formatMoney(t.budget)}</td>
                          <td><span className={`badge badge-${t.status || 'planned'}`}>{t.status || 'planned'}</span></td>
                          <td className="table-actions">
                            <button className="btn btn-danger btn-sm" onClick={() => deleteTrip(t)}>Delete</button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          <div className="section-block">
            <div className="section-block-head">
              <h2>Join requests</h2>
              <p className="muted small">{pendingCount} pending</p>
            </div>
            {requests.length === 0 ? (
              <div className="card empty-state small-empty"><p className="muted">No join requests yet.</p></div>
            ) : (
              <div className="table-wrap card">
                <table className="table">
                  <thead>
                    <tr>
                      <th>Trip</th>
                      <th>Traveler</th>
                      <th>Message</th>
                      <th>Status</th>
                      <th>Requested</th>
                      <th></th>
                    </tr>
                  </thead>
                  <tbody>
                    {requests.map((r) => {
                      const trip = trips.find((t) => t.id === r.tripId);
                      return (
                        <tr key={r.id}>
                          <td>{trip ? trip.destination : r.tripId}</td>
                          <td>{r.name || 'Traveler'}</td>
                          <td className="table-message">{r.message || '-'}</td>
                          <td><span className={`badge badge-${r.status || 'pending'}`}>{r.status || 'pending'}</span></td>
                          <td>{formatDate(r.createdAt)}</td>
                          <td className="table-actions">
                            {r.status === 'pending' && (
                              <>
                                <button className="btn btn-primary btn-sm" onClick={() => updateRequest(r, 'approved')}>Approve</button>
                                <button className="btn btn-danger btn-sm" onClick={() => updateRequest(r, 'rejected')}>Reject</button>
                              </>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}
