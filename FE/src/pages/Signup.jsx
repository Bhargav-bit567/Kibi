import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Signup() {
  const { signup } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  function onChange(e) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  }

  async function onSubmit(e) {
    e.preventDefault();
    setError('');
    if (form.password.length < 6) return setError('Password must be at least 6 characters.');
    if (form.password !== form.confirm) return setError('Passwords do not match.');
    setSubmitting(true);
    try {
      await signup(form.name, form.email, form.password);
      navigate('/onboarding', { replace: true });
    } catch (err) {
      setError(err.message || 'Signup failed.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="container page-pad narrow">
      <div className="page-head center">
        <p className="eyebrow">Join kibi</p>
        <h1>Create your account</h1>
        <p className="muted">Start planning trips that feel like you.</p>
      </div>
      <form className="card form-card" onSubmit={onSubmit}>
        {error && <div className="alert alert-error">{error}</div>}
        <label className="field">
          <span>Full name</span>
          <input className="input" name="name" value={form.name} onChange={onChange} placeholder="Your name" required />
        </label>
        <label className="field">
          <span>Email</span>
          <input className="input" type="email" name="email" value={form.email} onChange={onChange} placeholder="you@example.com" required />
        </label>
        <label className="field">
          <span>Password</span>
          <input className="input" type="password" name="password" value={form.password} onChange={onChange} placeholder="At least 6 characters" required />
        </label>
        <label className="field">
          <span>Confirm password</span>
          <input className="input" type="password" name="confirm" value={form.confirm} onChange={onChange} placeholder="Re-enter password" required />
        </label>
        <button className="btn btn-primary btn-block" type="submit" disabled={submitting}>
          {submitting ? 'Creating account...' : 'Create account'}
        </button>
        <p className="muted small center">Already have an account? <Link to="/login" className="link">Log in</Link></p>
      </form>
    </div>
  );
}
