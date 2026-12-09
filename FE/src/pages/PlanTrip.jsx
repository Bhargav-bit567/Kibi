import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { get, post } from '../api';
import { useAuth } from '../context/AuthContext';
import { readPreferences } from '../utils/preferences';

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
    travelStyle: 'solo',
    travelers: 1,
    interests: '',
    notes: ''
  });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const data = await get('/destinations');
        if (Array.isArray(data)) setDestinations(data);
      } catch {
        // ignore - user can type destination manually
      }
    })();
  }, []);

  useEffect(() => {
    const prefs = readPreferences(user?.id);
    if (!prefs) return;
    setForm((f) => ({
      ...f,
      travelStyle: prefs.travelStyle || f.travelStyle,
      interests: Array.isArray(prefs.interests) ? prefs.interests.join(', ') : f.interests,
      budget: prefs.budgetValue ? String(prefs.budgetValue) : f.budget
    }));
  }, [user?.id]);

  function onChange(e) {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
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
        travelers: Number(form.travelers) || 1,
        travelStyle: form.travelStyle,
        interests: form.interests
          .split(',')
          .map((x) => x.trim())
          .filter(Boolean),
        notes: form.notes,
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
    <div className="container page-pad narrow">
      <div className="page-head">
        <p className="eyebrow">Plan a trip</p>
        <h1>Build your next getaway.</h1>
        <p className="muted">A few details is all it takes. We'll turn it into a day-by-day plan.</p>
      </div>

      <form className="card form-card" onSubmit={onSubmit}>
        {error && <div className="alert alert-error">{error}</div>}

        <label className="field">
          <span>Destination</span>
          <input className="input" list="dest-list" name="destination" value={form.destination} onChange={onChange} placeholder="e.g. Goa" required />
          <datalist id="dest-list">
            {destinations.map((d) => <option key={d.id} value={d.name} />)}
          </datalist>
        </label>

        <div className="form-row">
          <label className="field">
            <span>Start date</span>
            <input className="input" type="date" name="startDate" value={form.startDate} onChange={onChange} required />
          </label>
          <label className="field">
            <span>End date</span>
            <input className="input" type="date" name="endDate" value={form.endDate} onChange={onChange} required />
          </label>
        </div>

        <div className="form-row">
          <label className="field">
            <span>Budget (INR)</span>
            <input className="input" type="number" min="0" name="budget" value={form.budget} onChange={onChange} placeholder="e.g. 25000" />
          </label>
          <label className="field">
            <span>Travelers</span>
            <input className="input" type="number" min="1" name="travelers" value={form.travelers} onChange={onChange} />
          </label>
        </div>

        <label className="field">
          <span>Travel style</span>
          <select className="input" name="travelStyle" value={form.travelStyle} onChange={onChange}>
            <option value="solo">Solo</option>
            <option value="couple">Couple</option>
            <option value="family">Family</option>
            <option value="friends">Friends</option>
            <option value="adventure">Adventure</option>
            <option value="relaxed">Relaxed</option>
          </select>
        </label>

        <label className="field">
          <span>Interests (comma separated)</span>
          <input className="input" name="interests" value={form.interests} onChange={onChange} placeholder="beach, food, culture" />
        </label>

        <label className="field">
          <span>Notes (optional)</span>
          <textarea className="input" name="notes" rows="3" value={form.notes} onChange={onChange} placeholder="Anything we should keep in mind?" />
        </label>

        <button className="btn btn-primary btn-block" type="submit" disabled={submitting}>
          {submitting ? 'Creating your trip...' : 'Create itinerary'}
        </button>
      </form>
    </div>
  );
}
