import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { get } from '../api';
import { useAuth } from '../context/AuthContext';
import { readPreferences } from '../utils/preferences';

function formatDate(d) {
  if (!d) return '-';
  try { return new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }); }
  catch { return d; }
}

const featureCard = 'bg-white rounded-3xl border border-slate-100 shadow-xl shadow-slate-200/50 p-7 flex flex-col hover:-translate-y-1 transition duration-300';

export default function Dashboard() {
  const { user } = useAuth();
  const [tripCount, setTripCount] = useState(null);
  const [savedCount, setSavedCount] = useState(null);
  const [recent, setRecent] = useState([]);
  const [prefs, setPrefs] = useState(null);

  useEffect(() => {
    let mounted = true;
    setPrefs(readPreferences(user?.id));
    (async () => {
      try {
        const [trips, saved] = await Promise.all([
          get(`/trips?userId=${encodeURIComponent(user.id)}`),
          get(`/saved-itineraries?userId=${encodeURIComponent(user.id)}`).catch(() => [])
        ]);
        if (mounted) {
          const tripList = Array.isArray(trips) ? trips : [];
          setTripCount(tripList.length);
          setRecent(tripList.slice(-3).reverse());
          setSavedCount(Array.isArray(saved) ? saved.length : 0);
        }
      } catch {
        if (mounted) {
          setTripCount(0);
          setSavedCount(0);
        }
      }
    })();
    return () => { mounted = false; };
  }, [user?.id]);

  return (
    <div className="bg-[#F8FAFC] min-h-screen">
      <div className="max-w-6xl mx-auto px-6 py-14">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-[#005da7] font-semibold text-xs uppercase tracking-wider mb-2">Dashboard</p>
            <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-3">Welcome back, {user?.name?.split(' ')[0] || 'traveler'}.</h1>
            <p className="text-slate-600">Here's a quick look at your Kibi account.</p>
          </div>
          {user?.role === 'admin' && (
            <Link to="/admin" className="px-5 py-2.5 rounded-full bg-white text-slate-800 text-sm font-semibold border border-slate-200 hover:bg-slate-50 transition w-fit">Admin panel</Link>
          )}
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
          <div className="bg-white rounded-3xl border border-slate-100 shadow-xl shadow-slate-200/50 p-6">
            <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Trips planned</div>
            <div className="text-3xl font-extrabold text-[#005da7]">{tripCount === null ? '...' : tripCount}</div>
          </div>
          <div className="bg-white rounded-3xl border border-slate-100 shadow-xl shadow-slate-200/50 p-6">
            <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Saved itineraries</div>
            <div className="text-3xl font-extrabold text-[#005da7]">{savedCount === null ? '...' : savedCount}</div>
          </div>
          <div className="bg-white rounded-3xl border border-slate-100 shadow-xl shadow-slate-200/50 p-6">
            <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Name</div>
            <div className="text-lg font-bold text-slate-800 truncate">{user?.name}</div>
          </div>
          <div className="bg-white rounded-3xl border border-slate-100 shadow-xl shadow-slate-200/50 p-6">
            <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Email</div>
            <div className="text-sm font-semibold text-slate-800 truncate">{user?.email}</div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <Link to="/plan" className={featureCard}>
            <div className="w-12 h-12 rounded-2xl bg-blue-50 text-[#005da7] flex items-center justify-center font-bold text-lg mb-5">K</div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">Plan a trip</h3>
            <p className="text-slate-500 text-sm mb-4 flex-1">Set your dates and let Kibi build the day-by-day plan.</p>
            <span className="text-[#005da7] text-sm font-semibold">Start planning →</span>
          </Link>
          <Link to="/discover" className={featureCard}>
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold text-lg mb-5">K</div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">Discover places</h3>
            <p className="text-slate-500 text-sm mb-4 flex-1">Browse destinations by mood, tags, and travel style.</p>
            <span className="text-[#005da7] text-sm font-semibold">Explore →</span>
          </Link>
          <Link to="/saved" className={featureCard}>
            <div className="w-12 h-12 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center font-bold text-lg mb-5">K</div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">Saved itineraries</h3>
            <p className="text-slate-500 text-sm mb-4 flex-1">Keep the plans worth revisiting in one calm place.</p>
            <span className="text-[#005da7] text-sm font-semibold">View saved →</span>
          </Link>
        </div>

        <div className="mb-12">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">Your travel style</h2>
            <Link to="/onboarding" className="text-sm font-semibold text-[#005da7] hover:underline">Edit preferences</Link>
          </div>
          {prefs ? (
            <div className="bg-white rounded-3xl border border-slate-100 shadow-xl shadow-slate-200/50 p-6 space-y-3">
              <div className="flex justify-between gap-4 text-sm"><span className="text-slate-500">Travel style</span><strong className="text-slate-800">{prefs.travelStyle || 'Not set'}</strong></div>
              <div className="flex justify-between gap-4 text-sm"><span className="text-slate-500">Budget range</span><strong className="text-slate-800">{prefs.budgetRange || 'Not set'}</strong></div>
              <div className="flex justify-between gap-4 text-sm items-center">
                <span className="text-slate-500">Interests</span>
                <span className="flex flex-wrap gap-2 justify-end">
                  {(prefs.interests || []).length
                    ? prefs.interests.map((i) => <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-xs" key={i}>{i}</span>)
                    : <span className="text-slate-400 text-xs">Not set</span>}
                </span>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-3xl border border-slate-100 shadow-xl shadow-slate-200/50 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-slate-500 text-sm">Tell Kibi how you like to travel to get better suggestions.</p>
              <Link to="/onboarding" className="px-5 py-2.5 rounded-full bg-[#005da7] text-white text-sm font-semibold hover:bg-[#2976c7] transition w-fit">Set preferences</Link>
            </div>
          )}
        </div>

        <div>
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">Recent trips</h2>
            <Link to="/my-trips" className="text-sm font-semibold text-[#005da7] hover:underline">View all</Link>
          </div>
          {recent.length === 0 ? (
            <div className="bg-white rounded-3xl border border-slate-100 shadow-xl shadow-slate-200/50 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-slate-500 text-sm">No trips yet. Plan your first one.</p>
              <Link to="/plan" className="px-5 py-2.5 rounded-full bg-[#005da7] text-white text-sm font-semibold hover:bg-[#2976c7] transition w-fit">Plan a trip</Link>
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              {recent.map((t) => (
                <div className="bg-white rounded-3xl border border-slate-100 shadow-xl shadow-slate-200/50 p-6 flex flex-col md:flex-row md:items-center justify-between gap-4" key={t.id}>
                  <div>
                    <div className="text-lg font-bold text-slate-900">{t.destination}</div>
                    <div className="text-sm text-slate-500">{formatDate(t.startDate)} to {formatDate(t.endDate)} - {t.travelStyle}</div>
                  </div>
                  <div className="flex gap-2">
                    <Link to={`/trips/${t.id}`} className="px-4 py-2 rounded-full text-sm font-semibold text-slate-600 hover:bg-slate-100 transition">Details</Link>
                    <Link to={`/itinerary/${t.id}`} className="px-4 py-2 rounded-full text-sm font-semibold text-[#005da7] border border-[#005da7]/30 hover:bg-[#005da7]/5 transition">Open</Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
