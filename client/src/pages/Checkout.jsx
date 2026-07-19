import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import api from '../api/axios';

const emptyForm = { fullName: '', address: '', city: '', zip: '', card: '', expiry: '', cvc: '' };

export default function Checkout() {
  const { items, subtotal, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ ...emptyForm, fullName: user?.name || '' });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState('');

  const shippingFee = subtotal >= 150 ? 0 : 9.99;
  const tax = Number((subtotal * 0.07).toFixed(2));
  const total = Number((subtotal + shippingFee + tax).toFixed(2));

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  function validate() {
    const e = {};
    if (!form.fullName.trim()) e.fullName = 'Required';
    if (!form.address.trim()) e.address = 'Required';
    if (!form.city.trim()) e.city = 'Required';
    if (!/^\d{4,6}$/.test(form.zip.trim())) e.zip = 'Enter a valid ZIP code';
    if (!/^\d{13,19}$/.test(form.card.replace(/\s/g, ''))) e.card = 'Enter a valid card number';
    if (!/^\d{2}\/\d{2}$/.test(form.expiry.trim())) e.expiry = 'MM/YY';
    if (!/^\d{3,4}$/.test(form.cvc.trim())) e.cvc = 'Invalid CVC';
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!user) {
      navigate('/login', { state: { from: { pathname: '/checkout' } } });
      return;
    }
    if (!validate()) return;

    setSubmitting(true);
    setServerError('');
    try {
      const { data } = await api.post('/orders', {
        items: items.map((i) => ({ productId: i.productId, size: i.size, quantity: i.quantity })),
        shipping: {
          fullName: form.fullName,
          address: form.address,
          city: form.city,
          zip: form.zip,
        },
      });
      clearCart();
      navigate('/orders', { state: { justPlaced: data.order.id } });
    } catch (err) {
      setServerError(err.response?.data?.message || 'Something went wrong placing your order.');
    } finally {
      setSubmitting(false);
    }
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-xl px-4 py-24 text-center sm:px-6">
        <p className="font-display text-2xl font-semibold">Nothing to check out yet</p>
        <p className="mt-2 font-mono text-xs text-slate">Add a pair to your cart first.</p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <h1 className="mb-8 font-display text-3xl font-bold">Checkout</h1>

      <div className="grid gap-10 lg:grid-cols-[1fr_300px]">
        <form onSubmit={handleSubmit} className="space-y-8">
          <fieldset>
            <legend className="mb-3 font-mono text-xs uppercase tracking-wide text-slate">Shipping address</legend>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Full name" error={errors.fullName} full>
                <input
                  value={form.fullName}
                  onChange={(e) => update('fullName', e.target.value)}
                  className="input"
                />
              </Field>
              <Field label="Street address" error={errors.address} full>
                <input
                  value={form.address}
                  onChange={(e) => update('address', e.target.value)}
                  className="input"
                />
              </Field>
              <Field label="City" error={errors.city}>
                <input value={form.city} onChange={(e) => update('city', e.target.value)} className="input" />
              </Field>
              <Field label="ZIP code" error={errors.zip}>
                <input value={form.zip} onChange={(e) => update('zip', e.target.value)} className="input" />
              </Field>
            </div>
          </fieldset>

          <fieldset>
            <legend className="mb-3 font-mono text-xs uppercase tracking-wide text-slate">Payment (demo — no real charge)</legend>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Card number" error={errors.card} full>
                <input
                  value={form.card}
                  onChange={(e) => update('card', e.target.value)}
                  placeholder="4242 4242 4242 4242"
                  className="input"
                />
              </Field>
              <Field label="Expiry (MM/YY)" error={errors.expiry}>
                <input value={form.expiry} onChange={(e) => update('expiry', e.target.value)} placeholder="12/28" className="input" />
              </Field>
              <Field label="CVC" error={errors.cvc}>
                <input value={form.cvc} onChange={(e) => update('cvc', e.target.value)} placeholder="123" className="input" />
              </Field>
            </div>
          </fieldset>

          {serverError && <p className="font-mono text-xs text-rust">{serverError}</p>}

          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-sm bg-ink py-3 font-mono text-sm uppercase tracking-wide text-paper hover:bg-inkSoft disabled:opacity-50 sm:w-auto sm:px-8"
          >
            {submitting ? 'Placing order…' : `Place order — $${total.toFixed(2)}`}
          </button>
        </form>

        <div className="h-fit border border-ink/10 bg-white p-6">
          <h2 className="mb-4 font-mono text-xs uppercase tracking-wide text-slate">Order summary</h2>
          <ul className="mb-4 space-y-2 font-mono text-xs">
            {items.map((i) => (
              <li key={i.key} className="flex justify-between">
                <span className="text-slate">{i.name} × {i.quantity} (sz {i.size})</span>
                <span>${(i.unitPrice * i.quantity).toFixed(2)}</span>
              </li>
            ))}
          </ul>
          <div className="space-y-2 border-t border-ink/10 pt-3 font-mono text-sm">
            <div className="flex justify-between">
              <span className="text-slate">Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate">Shipping</span>
              <span>{shippingFee === 0 ? 'Free' : `$${shippingFee.toFixed(2)}`}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate">Tax</span>
              <span>${tax.toFixed(2)}</span>
            </div>
            <div className="flex justify-between border-t border-ink/10 pt-2 text-base font-semibold">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Field({ label, error, children, full }) {
  return (
    <label className={`block ${full ? 'sm:col-span-2' : ''}`}>
      <span className="mb-1 block font-mono text-[11px] uppercase tracking-wide text-slate">{label}</span>
      {children}
      {error && <span className="mt-1 block font-mono text-[11px] text-rust">{error}</span>}
    </label>
  );
}
