import { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { get } from '../api';
import { useAuth } from '../context/AuthContext';

export default function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [tripCount, setTripCount] = useState(null);
  const [recentTrips, setRecentTrips] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const trips = await get(`/trips?userId=${encodeURIComponent(user.id)}`);
        if (mounted) {
          const tripList = Array.isArray(trips) ? trips : [];
          setTripCount(tripList.length);
          setRecentTrips(tripList.slice(-3).reverse());
        }
      } catch {
        if (mounted) {
          setTripCount(0);
          setRecentTrips([]);
        }
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => { mounted = false; };
  }, [user?.id]);

  const initials = user?.name ? user.name.split(' ').map(n => n[0]).join('').toUpperCase() : '?';

  return (
    <main className="flex-1 overflow-y-auto">
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Hero Section with Overlapping Avatar + Profile Card */}
        <section className="relative mb-12">
          {/* Hero Cover Image */}
          <div className="relative rounded-[28px] md:rounded-[36px] overflow-hidden shadow-lg h-64 sm:h-80 md:h-[380px] w-full bg-gradient-to-br from-primary/20 to-secondary/20">
            <img
              src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=80"
              alt="Cover"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Overlapping Profile Card */}
          <div className="px-4 sm:px-8 -mt-20 sm:-mt-24 md:-mt-28 relative z-20">
            <div className="flex flex-col md:flex-row items-center md:items-end gap-6 md:gap-8">
              {/* Avatar */}
              <div className="flex-shrink-0">
                <div className="w-36 h-36 sm:w-44 sm:h-44 md:w-52 md:h-52 rounded-full overflow-hidden border-4 sm:border-[6px] border-white dark:border-slate-900 shadow-2xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white text-5xl font-bold">
                  {initials}
                </div>
              </div>

              {/* Profile & Stats Card */}
              <div className="flex-grow bg-white/70 dark:bg-slate-900/75 backdrop-blur-2xl rounded-[28px] sm:rounded-[36px] p-6 sm:p-8 md:p-10 shadow-[0_15px_40px_-15px_rgba(0,0,0,0.15)] border border-white/80 dark:border-white/10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 md:gap-10 w-full">
                <div className="space-y-3 flex-1">
                  <div className="flex items-center gap-4">
                    <h1 className="font-heading font-extrabold text-2xl sm:text-3xl md:text-4xl text-slate-900 dark:text-white tracking-tight">
                      {user?.name || 'Traveler'}
                    </h1>
                    {user?.role === 'admin' && (
                      <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-bold">Admin</span>
                    )}
                  </div>
                  <p className="font-body text-sm sm:text-base text-slate-700 dark:text-slate-200 leading-relaxed font-medium max-w-xl">
                    {user?.email || 'passionate traveler'}
                  </p>
                </div>

                {/* Stats Column */}
                <div className="w-full lg:w-auto lg:min-w-[210px] lg:border-l lg:border-slate-200/60 dark:lg:border-slate-700/60 lg:pl-8 flex flex-row lg:flex-col justify-between sm:justify-start lg:justify-center gap-5 sm:gap-8 lg:gap-5 pt-4 lg:pt-0 border-t lg:border-t-0 border-slate-200/60 dark:border-slate-700/60">
                  <div>
                    <p className="text-[11px] font-extrabold tracking-wider text-slate-500 dark:text-slate-400 uppercase">Trips Planned</p>
                    <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-primary mt-0.5">
                      {loading ? '...' : tripCount || 0}
                    </h3>
                  </div>
                  <div>
                    <p className="text-[11px] font-extrabold tracking-wider text-slate-400 dark:text-slate-500 uppercase">Member Since</p>
                    <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-primary mt-0.5">2024</h3>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column - Quick Actions & Recent Trips */}
          <div className="lg:col-span-8 space-y-8">
            {/* Quick Actions */}
            <div className="glass-panel p-6 rounded-3xl space-y-4 border border-slate-200/80 dark:border-slate-800">
              <h3 className="font-heading font-bold text-lg text-on-surface flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">bolt</span>
                Quick Actions
              </h3>
              <div className="grid grid-cols-1 gap-3">
                <button
                  onClick={() => navigate('/plan')}
                  className="flex items-center justify-between p-3.5 rounded-2xl bg-primary/5 dark:bg-primary/10 hover:bg-primary/10 dark:hover:bg-primary/15 transition-colors border border-primary/10 dark:border-primary/20 group"
                >
                  <div className="flex items-center gap-3">
                    <span className="w-9 h-9 rounded-xl bg-primary text-white flex items-center justify-center font-bold text-sm shadow-sm">
                      <span className="material-symbols-outlined text-lg">add_location_alt</span>
                    </span>
                    <div className="text-left">
                      <p className="font-heading font-semibold text-sm text-on-surface">Create Itinerary</p>
                      <p className="text-xs text-on-surface-variant">Build AI-customized plan</p>
                    </div>
                  </div>
                  <span className="material-symbols-outlined text-slate-400 dark:text-slate-500 group-hover:translate-x-1 transition-transform">
                    chevron_right
                  </span>
                </button>

                <button
                  onClick={() => navigate('/discover')}
                  className="flex items-center justify-between p-3.5 rounded-2xl bg-secondary/5 dark:bg-secondary/10 hover:bg-secondary/10 dark:hover:bg-secondary/15 transition-colors border border-secondary/10 dark:border-secondary/20 group"
                >
                  <div className="flex items-center gap-3">
                    <span className="w-9 h-9 rounded-xl bg-secondary text-white flex items-center justify-center font-bold text-sm shadow-sm">
                      <span className="material-symbols-outlined text-lg">travel_explore</span>
                    </span>
                    <div className="text-left">
                      <p className="font-heading font-semibold text-sm text-on-surface">Discover Places</p>
                      <p className="text-xs text-on-surface-variant">Top trending destinations</p>
                    </div>
                  </div>
                  <span className="material-symbols-outlined text-slate-400 dark:text-slate-500 group-hover:translate-x-1 transition-transform">
                    chevron_right
                  </span>
                </button>
              </div>
            </div>

            {/* Recent Trips */}
            {recentTrips.length > 0 && (
              <section className="space-y-5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center font-bold">
                      <span className="material-symbols-outlined text-lg">luggage</span>
                    </div>
                    <h2 className="font-heading font-bold text-xl md:text-2xl text-on-surface">Recent Trips</h2>
                  </div>
                  <Link to="/my-trips" className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:text-primary-container transition-colors group">
                    View All
                    <span className="material-symbols-outlined text-sm transition-transform group-hover:translate-x-1">
                      arrow_forward
                    </span>
                  </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {recentTrips.map((trip) => (
                    <div
                      key={trip.id}
                      onClick={() => navigate(`/itinerary/${trip.id}`)}
                      className="glass-panel rounded-[16px] overflow-hidden p-4 border border-slate-200/80 dark:border-slate-800 hover:shadow-md transition-all cursor-pointer group"
                    >
                      <div className="relative h-32 w-full mb-4 rounded-lg overflow-hidden bg-slate-100 dark:bg-slate-800">
                        <img
                          src={trip.image || 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=400&q=80'}
                          alt={trip.destination}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                        />
                      </div>
                      <h3 className="font-bold text-slate-900 dark:text-white mb-1 group-hover:text-primary transition-colors">
                        {trip.destination}
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mb-2">
                        {new Date(trip.startDate).toLocaleDateString('en-IN', { month: 'short', day: 'numeric' })} -{' '}
                        {new Date(trip.endDate).toLocaleDateString('en-IN', { month: 'short', day: 'numeric' })}
                      </p>
                      <div className="flex gap-1 flex-wrap">
                        {[trip.travelStyle, ...(trip.interests?.slice(0, 1) || [])].map((tag) => (
                          <span key={tag} className="bg-primary-fixed text-on-primary-fixed text-xs px-2 py-1 rounded-full font-medium">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* Right Column - Sidebar */}
          <aside className="lg:col-span-4 space-y-6">
            {/* Travel Stats */}
            <div className="glass-panel p-6 rounded-3xl space-y-4 border border-slate-200/80 dark:border-slate-800">
              <h3 className="font-heading font-bold text-lg text-on-surface flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">emoji_events</span>
                Travel Stats
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-primary/5 dark:bg-primary/10 rounded-2xl p-4 text-center">
                  <div className="text-2xl font-bold text-primary">{loading ? '...' : tripCount || 0}</div>
                  <div className="text-xs text-on-surface-variant mt-1">Planned Trips</div>
                </div>
                <div className="bg-secondary/5 dark:bg-secondary/10 rounded-2xl p-4 text-center">
                  <div className="text-2xl font-bold text-secondary">{recentTrips.length}</div>
                  <div className="text-xs text-on-surface-variant mt-1">Recent</div>
                </div>
              </div>
            </div>

            {/* Account Tools */}
            <div className="glass-panel p-6 rounded-3xl space-y-4 border border-slate-200/80 dark:border-slate-800">
              <h3 className="font-heading font-bold text-lg text-on-surface flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">folder_managed</span>
                Account
              </h3>
              <div className="space-y-3">
                <Link
                  to="/saved"
                  className="p-3.5 rounded-2xl border border-slate-200/60 dark:border-slate-700 hover:bg-slate-100/50 dark:hover:bg-slate-800/50 transition-all flex items-center justify-between group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center flex-shrink-0">
                      <span className="material-symbols-outlined text-xl">bookmark</span>
                    </div>
                    <div>
                      <h4 className="font-heading font-semibold text-sm text-on-surface">Saved Itineraries</h4>
                      <p className="text-xs text-on-surface-variant">Your plan library</p>
                    </div>
                  </div>
                  <span className="material-symbols-outlined text-slate-400 dark:text-slate-500 group-hover:translate-x-1 transition-transform">
                    chevron_right
                  </span>
                </Link>

                {user?.role === 'admin' && (
                  <Link
                    to="/admin"
                    className="p-3.5 rounded-2xl border border-slate-200/60 dark:border-slate-700 hover:bg-slate-100/50 dark:hover:bg-slate-800/50 transition-all flex items-center justify-between group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-600 flex items-center justify-center flex-shrink-0">
                        <span className="material-symbols-outlined text-xl">admin_panel_settings</span>
                      </div>
                      <div>
                        <h4 className="font-heading font-semibold text-sm text-on-surface">Admin Panel</h4>
                        <p className="text-xs text-on-surface-variant">System management</p>
                      </div>
                    </div>
                    <span className="material-symbols-outlined text-slate-400 dark:text-slate-500 group-hover:translate-x-1 transition-transform">
                      chevron_right
                    </span>
                  </Link>
                )}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
