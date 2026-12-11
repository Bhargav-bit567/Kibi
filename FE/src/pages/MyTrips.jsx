import { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { get, del } from '../api';
import { useAuth } from '../context/AuthContext';

function formatDateRange(start, end) {
  if (!start || !end) return '-';
  try {
    const s = new Date(start).toLocaleDateString('en-IN', { day: 'short', month: 'short' });
    const e = new Date(end).toLocaleDateString('en-IN', { day: 'short', month: 'short' });
    return `${s} - ${e}`;
  } catch {
    return 'TBD';
  }
}

function getStatusBadge(startDate) {
  const isUpcoming = new Date(startDate) >= new Date();
  if (isUpcoming) {
    return (
      <span className="bg-secondary-fixed/90 backdrop-blur-md text-on-secondary-fixed text-xs px-3 py-1.5 rounded-full flex items-center gap-1 shadow-sm font-semibold">
        <span className="material-symbols-outlined text-[14px]">flight</span> Upcoming
      </span>
    );
  }
  return (
    <span className="bg-surface-container/90 backdrop-blur-md text-slate-600 font-semibold text-xs px-2.5 py-1 rounded-full flex items-center gap-1">
      <span className="material-symbols-outlined text-[14px]">check_circle</span> Completed
    </span>
  );
}

export default function MyTrips() {
  const { user } = useAuth();
  const navigate = useNavigate();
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

  useEffect(() => {
    if (user?.id) load();
  }, [user?.id]);

  async function handleDelete(id) {
    if (!confirm('Delete this trip?')) return;
    try {
      await del(`/trips/${id}`);
      setTrips((t) => t.filter((x) => x.id !== id));
    } catch (err) {
      alert(err.message || 'Failed to delete trip');
    }
  }

  const now = new Date();
  const upcoming = trips.filter((t) => new Date(t.startDate) >= now).sort((a, b) => new Date(a.startDate) - new Date(b.startDate));
  const past = trips.filter((t) => new Date(t.startDate) < now).sort((a, b) => new Date(b.startDate) - new Date(a.startDate));
  const hasTrips = upcoming.length > 0 || past.length > 0;

  return (
    <main className="flex-1 overflow-y-auto">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="mb-12 mt-8 md:mt-12 text-center md:text-left">
          <h1 className="text-4xl md:text-5xl font-bold text-gradient mb-4">Your Journeys</h1>
          <p className="text-lg text-slate-600 max-w-2xl">
            Revisit past memories and prepare for upcoming adventures. Every trip is a new story.
          </p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-error/10 text-error rounded-lg font-body-md">
            {error}
          </div>
        )}

        {loading ? (
          <div className="text-center py-12">
            <p className="text-slate-500">Loading your trips...</p>
          </div>
        ) : !hasTrips ? (
          <section>
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-3">
                <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>
                  calendar_month
                </span>
                Upcoming Trips
              </h2>
            </div>
            <div
              className="glass-card rounded-[16px] overflow-hidden flex flex-col items-center justify-center p-[24px] min-h-[400px] border-dashed border-2 border-outline-variant hover:border-primary/50 transition-colors bg-surface-container-low/50 cursor-pointer group"
              onClick={() => navigate('/plan')}
            >
              <div className="w-16 h-16 rounded-full bg-primary-fixed flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <span className="material-symbols-outlined text-[32px] text-primary">add</span>
              </div>
              <h3 className="text-[20px] leading-[28px] font-bold text-slate-800 mb-2 text-center">
                Plan a New Journey
              </h3>
              <p className="text-slate-500 text-sm text-center mb-6 max-w-[200px]">
                Where will the wind take you next?
              </p>
              <button className="px-6 py-3 rounded-full bg-surface text-primary border border-outline-variant font-bold text-sm group-hover:bg-primary group-hover:text-white group-hover:border-primary transition-all shadow-sm">
                Start Exploring
              </button>
            </div>
          </section>
        ) : (
          <>
            {/* Upcoming Trips */}
            <section className="mb-16">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-3">
                  <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>
                    calendar_month
                  </span>
                  Upcoming Trips
                </h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {upcoming.length === 0 ? (
                  <div className="col-span-full text-center py-12">
                    <p className="text-slate-500 mb-4">No upcoming trips</p>
                    <Link to="/plan" className="inline-block px-6 py-3 rounded-full bg-primary text-white font-bold text-sm hover:bg-primary/90 transition-colors shadow-sm">
                      Plan a Trip
                    </Link>
                  </div>
                ) : (
                  <>
                    {upcoming.map((trip, idx) => (
                      <div
                        key={trip.id}
                        className="glass-card rounded-[16px] overflow-hidden group hover:-translate-y-1 transition-transform duration-300 cursor-pointer"
                        onClick={() => navigate(`/itinerary/${trip.id}`)}
                      >
                        <div className="relative h-48 w-full">
                          <img
                            alt={trip.destination || 'Trip'}
                            className="w-full h-full object-cover"
                            src={trip.image || 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200&q=80'}
                          />
                          <div className="absolute top-4 right-4">{getStatusBadge(trip.startDate)}</div>
                        </div>
                        <div className="p-[24px]">
                          <h3 className="text-[20px] leading-[28px] font-bold text-slate-800 mb-2 group-hover:text-primary transition-colors">
                            {trip.destination || 'Trip'}
                          </h3>
                          <p className="text-slate-500 text-sm mb-4 flex items-center gap-2">
                            <span className="material-symbols-outlined text-[18px] text-primary">schedule</span>
                            {formatDateRange(trip.startDate, trip.endDate)}
                          </p>
                          <div className="flex flex-wrap gap-2 mb-6">
                            {[trip.travelStyle || 'Travel', ...(trip.interests?.slice(0, 1) || [])].map((tag) => (
                              <span key={tag} className="bg-primary-fixed text-on-primary-fixed text-xs px-3 py-1 rounded-full font-medium">
                                {tag}
                              </span>
                            ))}
                          </div>
                          <div className="flex gap-2">
                            <button
                              className="flex-1 py-3 rounded-full border border-primary text-primary font-bold text-sm hover:bg-primary/5 transition-colors"
                              onClick={(e) => {
                                e.stopPropagation();
                                navigate(`/itinerary/${trip.id}`);
                              }}
                            >
                              View Itinerary
                            </button>
                            <button
                              className="px-4 py-3 rounded-full bg-error/10 border border-error text-error font-bold text-sm hover:bg-error/20 transition-colors"
                              title="Delete trip"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleDelete(trip.id);
                              }}
                            >
                              Delete
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                    {/* Add new trip button */}
                    <div
                      className="glass-card rounded-[16px] overflow-hidden flex flex-col items-center justify-center p-[24px] min-h-[400px] border-dashed border-2 border-outline-variant hover:border-primary/50 transition-colors bg-surface-container-low/50 cursor-pointer group"
                      onClick={() => navigate('/plan')}
                    >
                      <div className="w-16 h-16 rounded-full bg-primary-fixed flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                        <span className="material-symbols-outlined text-[32px] text-primary">add</span>
                      </div>
                      <h3 className="text-[20px] leading-[28px] font-bold text-slate-800 mb-2 text-center">
                        Plan a New Journey
                      </h3>
                      <p className="text-slate-500 text-sm text-center mb-6 max-w-[200px]">
                        Where will the wind take you next?
                      </p>
                      <button className="px-6 py-3 rounded-full bg-surface text-primary border border-outline-variant font-bold text-sm group-hover:bg-primary group-hover:text-white group-hover:border-primary transition-all shadow-sm">
                        Start Exploring
                      </button>
                    </div>
                  </>
                )}
              </div>
            </section>

            {/* Past Trips */}
            {past.length > 0 && (
              <section>
                <div className="flex items-center justify-between mb-8">
                  <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-3">
                    <span className="material-symbols-outlined text-tertiary-container" style={{ fontVariationSettings: "'FILL' 1" }}>
                      photo_library
                    </span>
                    Past Memories
                  </h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {past.map((trip, idx) => (
                    <div
                      key={trip.id}
                      className="glass-card rounded-[16px] overflow-hidden group hover:-translate-y-1 transition-transform duration-300 cursor-pointer"
                      onClick={() => navigate(`/itinerary/${trip.id}`)}
                    >
                      <div className="relative h-48 w-full">
                        <img
                          alt={trip.destination || 'Trip'}
                          className="w-full h-full object-cover"
                          src={trip.image || 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200&q=80'}
                        />
                        <div className="absolute top-4 right-4">{getStatusBadge(trip.startDate)}</div>
                      </div>
                      <div className="p-[24px]">
                        <h3 className="text-[20px] leading-[28px] font-bold text-slate-800 mb-2 group-hover:text-primary transition-colors">
                          {trip.destination || 'Trip'}
                        </h3>
                        <p className="text-slate-500 text-sm mb-4 flex items-center gap-2">
                          <span className="material-symbols-outlined text-[18px] text-primary">schedule</span>
                          {formatDateRange(trip.startDate, trip.endDate)}
                        </p>
                        <div className="flex flex-wrap gap-2 mb-6">
                          {[trip.travelStyle || 'Travel', ...(trip.interests?.slice(0, 1) || [])].map((tag) => (
                            <span key={tag} className="bg-primary-fixed text-on-primary-fixed text-xs px-3 py-1 rounded-full font-medium">
                              {tag}
                            </span>
                          ))}
                        </div>
                        <div className="flex gap-2">
                          <button
                            className="flex-1 py-3 rounded-full border border-primary text-primary font-bold text-sm hover:bg-primary/5 transition-colors"
                            onClick={(e) => {
                              e.stopPropagation();
                              navigate(`/itinerary/${trip.id}`);
                            }}
                          >
                            View Itinerary
                          </button>
                          <button
                            className="px-4 py-3 rounded-full bg-error/10 border border-error text-error font-bold text-sm hover:bg-error/20 transition-colors"
                            title="Delete trip"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleDelete(trip.id);
                            }}
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </>
        )}
      </div>
    </main>
  );
}
