import { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { del, get } from '../api';
import { useAuth } from '../context/AuthContext';

export default function SavedItineraries() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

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
    <main className="flex-1 overflow-y-auto">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="mb-12 mt-8 md:mt-12 text-center md:text-left">
          <h1 className="text-4xl md:text-5xl font-bold text-gradient mb-4">Plans Worth Keeping</h1>
          <p className="text-lg text-slate-600 max-w-2xl">
            Your saved day-by-day plans, ready whenever you are.
          </p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-error/10 text-error rounded-lg font-body-md">
            {error}
          </div>
        )}

        {loading ? (
          <div className="text-center py-12">
            <p className="text-slate-500">Loading saved itineraries...</p>
          </div>
        ) : items.length === 0 ? (
          <section>
            <div className="glass-card rounded-[16px] overflow-hidden flex flex-col items-center justify-center p-[24px] min-h-[300px] border-dashed border-2 border-outline-variant hover:border-primary/50 transition-colors bg-surface-container-low/50">
              <div className="w-16 h-16 rounded-full bg-primary-fixed flex items-center justify-center mb-6">
                <span className="material-symbols-outlined text-[32px] text-primary">bookmark</span>
              </div>
              <h3 className="text-[20px] leading-[28px] font-bold text-slate-800 mb-2 text-center">
                Nothing saved yet
              </h3>
              <p className="text-slate-500 text-sm text-center mb-6 max-w-[200px]">
                Open an itinerary and hit save to keep it here.
              </p>
              <div className="flex gap-3">
                <Link
                  to="/my-trips"
                  className="px-6 py-3 rounded-full bg-primary text-white font-bold text-sm hover:bg-primary/90 transition-colors shadow-sm"
                >
                  View My Trips
                </Link>
                <Link
                  to="/plan"
                  className="px-6 py-3 rounded-full border border-outline-variant text-primary font-bold text-sm hover:bg-surface-container-lowest transition-colors"
                >
                  Plan a Trip
                </Link>
              </div>
            </div>
          </section>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map((item) => {
              const days = Array.isArray(item.days) ? item.days : [];
              return (
                <div
                  key={item.id}
                  className="glass-card rounded-[16px] overflow-hidden border border-slate-200/80 dark:border-slate-800 hover:shadow-md transition-all group flex flex-col h-full"
                >
                  {/* Header */}
                  <div className="p-6 border-b border-slate-200/80 dark:border-slate-800">
                    <h3 className="font-bold text-lg text-slate-900 dark:text-white mb-1 group-hover:text-primary transition-colors">
                      {item.name || item.destination || 'Saved Plan'}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {days.length} day{days.length !== 1 ? 's' : ''} •{' '}
                      {item.destination && `${item.destination} • `}
                      {item.budget && `INR ${Number(item.budget).toLocaleString('en-IN')}`}
                    </p>
                  </div>

                  {/* Days Preview */}
                  <div className="flex-1 p-6 overflow-y-auto">
                    {days.length > 0 ? (
                      <div className="space-y-3 text-sm">
                        {days.slice(0, 3).map((day, idx) => (
                          <div key={idx} className="text-slate-700 dark:text-slate-300">
                            <p className="font-semibold text-slate-900 dark:text-white">
                              Day {day.day || idx + 1}{day.title ? `: ${day.title}` : ''}
                            </p>
                            {Array.isArray(day.items) && day.items.length > 0 && (
                              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                                {day.items[0]}
                              </p>
                            )}
                          </div>
                        ))}
                        {days.length > 3 && (
                          <p className="text-xs text-primary font-medium pt-2">
                            + {days.length - 3} more day{days.length - 3 !== 1 ? 's' : ''}
                          </p>
                        )}
                      </div>
                    ) : (
                      <p className="text-slate-500 text-sm">No days planned</p>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="p-6 border-t border-slate-200/80 dark:border-slate-800 flex gap-2">
                    <button
                      onClick={() => navigate(`/itinerary/${item.id}`)}
                      className="flex-1 py-2 rounded-full border border-primary text-primary font-bold text-xs hover:bg-primary/5 transition-colors"
                    >
                      View
                    </button>
                    <button
                      onClick={() => handleDelete(item.id)}
                      className="flex-1 py-2 rounded-full bg-error/10 border border-error text-error font-bold text-xs hover:bg-error/20 transition-colors"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
}
