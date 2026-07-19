import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await register(form.name, form.email, form.password);
      navigate('/', { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || 'Could not create your account.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="mx-auto max-w-md px-4 py-16 sm:px-6">
      <h1 className="font-display text-2xl font-bold">Create an account</h1>
      <p className="mt-1 font-mono text-xs text-slate">Track orders and check out faster.</p>

      <form onSubmit={handleSubmit} className="mt-8 space-y-4">
        <label className="block">
          <span className="mb-1 block font-mono text-[11px] uppercase tracking-wide text-slate">Name</span>
          <input required value={form.name} onChange={(e) => update('name', e.target.value)} className="input" />
        </label>
        <label className="block">
          <span className="mb-1 block font-mono text-[11px] uppercase tracking-wide text-slate">Email</span>
          <input type="email" required value={form.email} onChange={(e) => update('email', e.target.value)} className="input" />
        </label>
        <label className="block">
          <span className="mb-1 block font-mono text-[11px] uppercase tracking-wide text-slate">Password</span>
          <input
            type="password"
            required
            minLength={6}
            value={form.password}
            onChange={(e) => update('password', e.target.value)}
            className="input"
          />
        </label>

        {error && <p className="font-mono text-xs text-rust">{error}</p>}

        <button
          type="submit"
          disabled={submitting}
          className="w-full rounded-sm bg-ink py-3 font-mono text-sm uppercase tracking-wide text-paper hover:bg-inkSoft disabled:opacity-50"
        >
          {submitting ? 'Creating account…' : 'Create account'}
        </button>
      </form>

      <p className="mt-6 font-mono text-xs text-slate">
        Already have an account?{' '}
        <Link to="/login" className="text-blueprint underline underline-offset-2">
          Log in
        </Link>
      </p>
    </div>
  );
}
