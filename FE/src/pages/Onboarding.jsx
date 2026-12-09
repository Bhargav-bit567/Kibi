import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { get, put } from '../api';
import { useAuth } from '../context/AuthContext';
import { readPreferences, savePreferences } from '../utils/preferences';

const TRAVEL_STYLES = [
  { value: 'solo', label: 'Solo' },
  { value: 'couple', label: 'Couple' },
  { value: 'family', label: 'Family' },
  { value: 'friends', label: 'Friends' },
  { value: 'adventure', label: 'Adventure' },
  { value: 'relaxed', label: 'Relaxed' }
];

const INTERESTS = [
  'beach', 'mountains', 'culture', 'food', 'adventure', 'nightlife',
  'nature', 'spiritual', 'history', 'shopping', 'relaxation', 'photography'
];

const BUDGETS = [
  { id: 'under-10k', label: 'Under INR 10,000', value: 10000 },
  { id: '10k-25k', label: 'INR 10,000 - 25,000', value: 25000 },
  { id: '25k-50k', label: 'INR 25,000 - 50,000', value: 50000 },
  { id: '50k-1l', label: 'INR 50,000 - 1,00,000', value: 100000 },
  { id: '1l-plus', label: 'INR 1,00,000+', value: 150000 }
];

export default function Onboarding() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ travelStyle: 'relaxed', interests: [], budget: '', budgetRange: '', budgetValue: null });
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    let mounted = true;
    const local = readPreferences(user?.id);
    if (local && mounted) {
      setForm((f) => ({ ...f, ...local, interests: Array.isArray(local.interests) ? local.interests : [] }));
      setLoading(false);
    }
    (async () => {
      if (!user?.id) return;
      try {
        const data = await get(`/preferences/${encodeURIComponent(user.id)}`);
        const prefs = data?.preferences || data;
        if (mounted && prefs && typeof prefs === 'object') {
          setForm((f) => ({
            ...f,
            travelStyle: prefs.travelStyle || f.travelStyle,
            interests: Array.isArray(prefs.interests) ? prefs.interests : f.interests,
            budget: prefs.budget || f.budget,
            budgetRange: prefs.budgetRange || f.budgetRange,
            budgetValue: prefs.budgetValue ?? f.budgetValue
          }));
        }
      } catch {
        // No saved preferences yet; local values or defaults are fine.
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => { mounted = false; };
  }, [user?.id]);

  function toggleInterest(value) {
    setForm((f) => ({
      ...f,
      interests: f.interests.includes(value)
        ? f.interests.filter((x) => x !== value)
        : [...f.interests, value]
    }));
  }

  function selectBudget(budget) {
    setForm((f) => ({ ...f, budget: budget.id, budgetRange: budget.label, budgetValue: budget.value }));
  }

  async function onSubmit(e) {
    e.preventDefault();
    setError('');
    if (!form.interests.length) return setError('Pick at least one interest.');
    if (!form.budget) return setError('Pick a budget range.');
    setSubmitting(true);
    const preferences = {
      travelStyle: form.travelStyle,
      interests: form.interests,
      budget: form.budget,
      budgetRange: form.budgetRange,
      budgetValue: form.budgetValue
    };
    try {
      await put(`/preferences/${encodeURIComponent(user.id)}`, { preferences });
    } catch {
      // Keep the experience usable offline; preferences are also stored locally.
    }
    savePreferences(user.id, preferences);
    setSubmitting(false);
    navigate('/dashboard', { replace: true });
  }

  return (
    <div className="container page-pad narrow">
      <div className="page-head">
        <p className="eyebrow">Welcome to Kibi</p>
        <h1>Tell us how you travel.</h1>
        <p className="muted">A few quick choices help Kibi shape trips that fit you. You can change these anytime.</p>
      </div>

      {loading ? (
        <p className="muted">Loading your preferences...</p>
      ) : (
        <form className="card form-card" onSubmit={onSubmit}>
          {error && <div className="alert alert-error">{error}</div>}

          <label className="field">
            <span>Travel style</span>
            <select className="input" value={form.travelStyle} onChange={(e) => setForm((f) => ({ ...f, travelStyle: e.target.value }))}>
              {TRAVEL_STYLES.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
            </select>
          </label>

          <div className="field">
            <span>Interests</span>
            <div className="tag-row">
              {INTERESTS.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  className={`chip ${form.interests.includes(tag) ? 'chip-active' : ''}`}
                  onClick={() => toggleInterest(tag)}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

          <div className="field">
            <span>Budget range</span>
            <div className="tag-row">
              {BUDGETS.map((b) => (
                <button
                  key={b.id}
                  type="button"
                  className={`chip ${form.budget === b.id ? 'chip-active' : ''}`}
                  onClick={() => selectBudget(b)}
                >
                  {b.label}
                </button>
              ))}
            </div>
          </div>

          <div className="row-gap">
            <button className="btn btn-primary" type="submit" disabled={submitting}>
              {submitting ? 'Saving...' : 'Save preferences'}
            </button>
            <button className="btn btn-ghost" type="button" onClick={() => navigate('/dashboard')}>
              Skip for now
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
