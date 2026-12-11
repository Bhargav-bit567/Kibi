import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { get, post } from '../api';
import { useAuth } from '../context/AuthContext';

const TRAVEL_STYLES = [
  { label: 'Adventure', icon: 'landscape' },
  { label: 'Nature', icon: 'eco' },
  { label: 'Relaxed', icon: 'wb_sunny' },
  { label: 'Culture', icon: 'museum' },
  { label: 'Food', icon: 'restaurant' }
];

const INTERESTS = [
  { label: 'Nature', icon: 'forest' },
  { label: 'Photography', icon: 'photo_camera' },
  { label: 'Cafés', icon: 'coffee' },
  { label: 'Trekking', icon: 'hiking' },
  { label: 'History', icon: 'history' },
  { label: 'Yoga', icon: 'self_improvement' }
];

export default function PlanTrip() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [destinations, setDestinations] = useState([]);
  const [form, setForm] = useState({
    destination: searchParams.get('destination') || '',
    startDate: '',
    endDate: '',
    budget: '',
    pace: 'balanced',
    socialPref: 'group',
    styles: ['Adventure'],
    interests: ['Nature']
  });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const data = await get('/destinations');
        if (Array.isArray(data)) setDestinations(data);
      } catch {
        // ignore
      }
    })();
  }, []);

  function onChange(e) {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  }

  function toggleStyle(style) {
    setForm((f) => ({
      ...f,
      styles: f.styles.includes(style)
        ? f.styles.filter((s) => s !== style)
        : [...f.styles, style]
    }));
  }

  function toggleInterest(interest) {
    setForm((f) => ({
      ...f,
      interests: f.interests.includes(interest)
        ? f.interests.filter((i) => i !== interest)
        : [...f.interests, interest]
    }));
  }

  async function onSubmit(e) {
    e.preventDefault();
    setError('');
    if (!form.destination) return setError('Please choose a destination.');
    if (!form.startDate || !form.endDate) return setError('Start and end dates are required.');
    if (new Date(form.endDate) < new Date(form.startDate)) return setError('End date must be after start date.');
    
    setSubmitting(true);
    try {
      const payload = {
        destination: form.destination,
        startDate: form.startDate,
        endDate: form.endDate,
        budget: form.budget === '' ? null : Number(form.budget),
        pace: form.pace,
        socialPreference: form.socialPref,
        styles: form.styles,
        interests: form.interests,
        userId: user?.id || null
      };
      const trip = await post('/trips', payload);
      navigate(`/itinerary/${trip.id}`);
    } catch (err) {
      setError(err.message || 'Could not create trip.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="flex-1 overflow-y-auto">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="text-center mb-10">
          <h1 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-primary mb-4 font-bold">
            Where to next?
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant">
            Let's craft your perfect journey. Tell us a bit about what you're looking for.
          </p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-error/10 text-error rounded-lg font-body-md">
            {error}
          </div>
        )}

        <form className="space-y-6" onSubmit={onSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Left Column - Form Fields */}
            <div className="space-y-6">
              <h3 className="font-headline-md text-headline-md text-primary mb-4">Trip Details</h3>

              {/* Destination */}
              <div>
                <label className="block font-label-md text-label-md text-primary mb-2">
                  Destination
                </label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline">
                    location_on
                  </span>
                  <input
                    className="w-full bg-surface-container-lowest/70 border border-outline-variant rounded-lg pl-12 pr-4 py-4 focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all font-body-md text-body-md text-on-surface placeholder:text-outline-variant"
                    name="destination"
                    placeholder="e.g. Kyoto, Japan or 'Somewhere warm'"
                    value={form.destination}
                    onChange={onChange}
                    list="dest-list"
                    required
                  />
                  <datalist id="dest-list">
                    {destinations.map((d) => (
                      <option key={d.id} value={d.name} />
                    ))}
                  </datalist>
                </div>
              </div>

              {/* Dates */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-label-md text-label-md text-primary mb-2">
                    Start Date
                  </label>
                  <input
                    className="w-full bg-surface-container-lowest/70 border border-outline-variant rounded-lg px-4 py-4 focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all font-body-md text-body-md text-on-surface"
                    type="date"
                    name="startDate"
                    value={form.startDate}
                    onChange={onChange}
                    required
                  />
                </div>
                <div>
                  <label className="block font-label-md text-label-md text-primary mb-2">
                    End Date
                  </label>
                  <input
                    className="w-full bg-surface-container-lowest/70 border border-outline-variant rounded-lg px-4 py-4 focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all font-body-md text-body-md text-on-surface"
                    type="date"
                    name="endDate"
                    value={form.endDate}
                    onChange={onChange}
                    required
                  />
                </div>
              </div>

              {/* Budget */}
              <div>
                <label className="block font-label-md text-label-md text-primary mb-2">
                  Budget (INR)
                </label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline">
                    payments
                  </span>
                  <input
                    className="w-full bg-surface-container-lowest/70 border border-outline-variant rounded-lg pl-12 pr-4 py-4 focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all font-body-md text-body-md text-on-surface"
                    type="number"
                    name="budget"
                    placeholder="Enter amount"
                    value={form.budget}
                    onChange={onChange}
                  />
                </div>
              </div>

              {/* Social Preference */}
              <div>
                <label className="block font-label-md text-label-md text-primary mb-2">
                  Social Preference
                </label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline">
                    group
                  </span>
                  <select
                    className="w-full bg-surface-container-lowest/70 border border-outline-variant rounded-lg pl-12 pr-10 py-4 focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all font-body-md text-body-md text-on-surface appearance-none"
                    name="socialPref"
                    value={form.socialPref}
                    onChange={onChange}
                  >
                    <option value="solo">Solo Traveler</option>
                    <option value="couple">Couple</option>
                    <option value="group">Small Group</option>
                    <option value="family">Family</option>
                  </select>
                  <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 text-outline pointer-events-none">
                    expand_more
                  </span>
                </div>
              </div>

              {/* Travel Pace */}
              <div>
                <label className="block font-label-md text-label-md text-primary mb-2">
                  Travel Pace
                </label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline">
                    speed
                  </span>
                  <select
                    className="w-full bg-surface-container-lowest/70 border border-outline-variant rounded-lg pl-12 pr-10 py-4 focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all font-body-md text-body-md text-on-surface appearance-none"
                    name="pace"
                    value={form.pace}
                    onChange={onChange}
                  >
                    <option value="slow">Slow - Relaxed</option>
                    <option value="balanced">Moderate - Balanced</option>
                    <option value="fast">Fast - Packed</option>
                  </select>
                  <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 text-outline pointer-events-none">
                    expand_more
                  </span>
                </div>
              </div>
            </div>

            {/* Right Column - Chips */}
            <div className="space-y-8">
              {/* Travel Styles */}
              <div className="p-6 bg-white/40 rounded-lg border border-outline-variant/30">
                <h3 className="font-headline-md text-headline-md text-primary mb-4">Travel Style</h3>
                <div className="flex flex-wrap gap-2">
                  {TRAVEL_STYLES.map((style) => (
                    <button
                      key={style.label}
                      type="button"
                      onClick={() => toggleStyle(style.label)}
                      className={`px-4 py-2 rounded-lg font-label-sm text-label-sm transition-colors flex items-center gap-2 ${
                        form.styles.includes(style.label)
                          ? 'bg-primary/20 text-primary border border-primary'
                          : 'bg-surface-container-lowest/50 text-on-surface border border-outline-variant/50 hover:bg-surface-container-lowest'
                      }`}
                    >
                      <span className="material-symbols-outlined text-sm">{style.icon}</span>
                      {style.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Interests */}
              <div className="p-6 bg-white/40 rounded-lg border border-outline-variant/30">
                <h3 className="font-headline-md text-headline-md text-primary mb-4">Interests</h3>
                <div className="flex flex-wrap gap-2">
                  {INTERESTS.map((interest) => (
                    <button
                      key={interest.label}
                      type="button"
                      onClick={() => toggleInterest(interest.label)}
                      className={`px-4 py-2 rounded-lg font-label-sm text-label-sm transition-colors flex items-center gap-2 ${
                        form.interests.includes(interest.label)
                          ? 'bg-primary/20 text-primary border border-primary'
                          : 'bg-surface-container-lowest/50 text-on-surface border border-outline-variant/50 hover:bg-surface-container-lowest'
                      }`}
                    >
                      <span className="material-symbols-outlined text-sm">{interest.icon}</span>
                      {interest.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <div className="pt-8 text-center">
            <button
              type="submit"
              disabled={submitting}
              className="w-full md:w-auto inline-flex items-center justify-center space-x-2 px-12 py-4 bg-primary text-white rounded-lg font-label-md text-label-md hover:bg-primary/90 disabled:opacity-50 transition-all shadow-[0_8px_30px_rgba(74,144,226,0.2)] hover:shadow-[0_12px_40px_rgba(74,144,226,0.3)] transform hover:-translate-y-1 duration-300"
            >
              <span>{submitting ? 'Generating your itinerary...' : 'Generate My Itinerary'}</span>
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
                magic_button
              </span>
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}
