import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await login(email, password);
      const dest = location.state?.from?.pathname || '/';
      navigate(dest, { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || 'Could not log in.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="mx-auto max-w-md px-4 py-16 sm:px-6">
      <h1 className="font-display text-2xl font-bold">Log in</h1>
      <p className="mt-1 font-mono text-xs text-slate">Welcome back to Sole Studio.</p>

      <form onSubmit={handleSubmit} className="mt-8 space-y-4">
        <label className="block">
          <span className="mb-1 block font-mono text-[11px] uppercase tracking-wide text-slate">Email</span>
          <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="input" />
        </label>
        <label className="block">
          <span className="mb-1 block font-mono text-[11px] uppercase tracking-wide text-slate">Password</span>
          <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} className="input" />
        </label>

        {error && <p className="font-mono text-xs text-rust">{error}</p>}

        <button
          type="submit"
          disabled={submitting}
          className="w-full rounded-sm bg-ink py-3 font-mono text-sm uppercase tracking-wide text-paper hover:bg-inkSoft disabled:opacity-50"
        >
          {submitting ? 'Logging in…' : 'Log in'}
        </button>
      </form>

      <p className="mt-6 font-mono text-xs text-slate">
        New here?{' '}
        <Link to="/register" className="text-blueprint underline underline-offset-2">
          Create an account
        </Link>
      </p>
      <p className="mt-2 font-mono text-[11px] text-slate">
        Tip: the very first account registered on this demo becomes an admin.
      </p>
    </div>
  );
}
