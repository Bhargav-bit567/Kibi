import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from || '/dashboard';
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  function onChange(e) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  }

  async function onSubmit(e) {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await login(form.email, form.password);
      navigate(from, { replace: true });
    } catch (err) {
      setError(err.message || 'Login failed.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="container page-pad narrow">
      <div className="page-head center">
        <p className="eyebrow">Welcome back</p>
        <h1>Log in to Kibi</h1>
        <p className="muted">Pick up where you left off.</p>
      </div>
      <form className="card form-card" onSubmit={onSubmit}>
        {error && <div className="alert alert-error">{error}</div>}
        <label className="field">
          <span>Email</span>
          <input className="input" type="email" name="email" value={form.email} onChange={onChange} placeholder="you@example.com" required />
        </label>
        <label className="field">
          <span>Password</span>
          <input className="input" type="password" name="password" value={form.password} onChange={onChange} placeholder="Your password" required />
        </label>
        <button className="btn btn-primary btn-block" type="submit" disabled={submitting}>
          {submitting ? 'Logging in...' : 'Log in'}
        </button>
        <p className="muted small center">New to Kibi? <Link to="/signup" className="link">Create an account</Link></p>
      </form>
    </div>
  );
}
