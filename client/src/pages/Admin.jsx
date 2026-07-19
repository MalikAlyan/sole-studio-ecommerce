import { useEffect, useState } from 'react';
import api from '../api/axios';

const emptyForm = {
  name: '', brand: '', category: 'Runners', price: '', salePrice: '', colorway: '',
  bgColor: '#EDEAE2', accentColor: '#2F5EFF', sku: '', description: '', stock: 20,
};

export default function Admin() {
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [tab, setTab] = useState('products');
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  function loadProducts() {
    return api.get('/products', { params: { limit: 100 } }).then(({ data }) => setProducts(data.products));
  }

  useEffect(() => {
    setLoading(true);
    Promise.all([loadProducts(), api.get('/orders/all').then(({ data }) => setOrders(data.orders))])
      .finally(() => setLoading(false));
  }, []);

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  function startEdit(p) {
    setEditingId(p.id);
    setForm({
      name: p.name, brand: p.brand, category: p.category, price: p.price, salePrice: p.salePrice || '',
      colorway: p.colorway, bgColor: p.bgColor, accentColor: p.accentColor, sku: p.sku,
      description: p.description, stock: p.stock,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function cancelEdit() {
    setEditingId(null);
    setForm(emptyForm);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    try {
      const payload = {
        ...form,
        price: Number(form.price),
        salePrice: form.salePrice ? Number(form.salePrice) : null,
        stock: Number(form.stock),
      };
      if (editingId) {
        await api.put(`/products/${editingId}`, payload);
      } else {
        await api.post('/products', payload);
      }
      await loadProducts();
      cancelEdit();
    } catch (err) {
      setError(err.response?.data?.message || 'Could not save this product.');
    }
  }

  async function handleDelete(id) {
    if (!confirm('Delete this product? This cannot be undone.')) return;
    await api.delete(`/products/${id}`);
    await loadProducts();
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <h1 className="mb-2 font-display text-3xl font-bold">Admin dashboard</h1>
      <p className="mb-8 font-mono text-xs text-slate">Manage inventory and review orders.</p>

      <div className="mb-8 flex gap-4 border-b border-ink/10 font-mono text-xs uppercase tracking-wide">
        {['products', 'orders'].map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`border-b-2 pb-2 ${tab === t ? 'border-blueprint text-blueprint' : 'border-transparent text-slate'}`}
          >
            {t}
          </button>
        ))}
      </div>

      {loading ? (
        <p className="font-mono text-xs text-slate">Loading…</p>
      ) : tab === 'products' ? (
        <div className="grid gap-10 lg:grid-cols-[380px_1fr]">
          <form onSubmit={handleSubmit} className="h-fit space-y-3 border border-ink/10 bg-white p-5">
            <h2 className="font-mono text-xs uppercase tracking-wide text-slate">
              {editingId ? `Editing #${editingId}` : 'Add a product'}
            </h2>
            <input placeholder="Name" required value={form.name} onChange={(e) => update('name', e.target.value)} className="input" />
            <div className="grid grid-cols-2 gap-3">
              <input placeholder="Brand" required value={form.brand} onChange={(e) => update('brand', e.target.value)} className="input" />
              <select value={form.category} onChange={(e) => update('category', e.target.value)} className="input">
                {['Runners', 'Basketball', 'Trail', 'Skate', 'Lifestyle'].map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <input type="number" placeholder="Price" required value={form.price} onChange={(e) => update('price', e.target.value)} className="input" />
              <input type="number" placeholder="Sale price (optional)" value={form.salePrice} onChange={(e) => update('salePrice', e.target.value)} className="input" />
            </div>
            <input placeholder="Colorway" value={form.colorway} onChange={(e) => update('colorway', e.target.value)} className="input" />
            <div className="grid grid-cols-2 gap-3">
              <label className="flex items-center gap-2 font-mono text-xs">
                BG <input type="color" value={form.bgColor} onChange={(e) => update('bgColor', e.target.value)} className="h-8 w-full" />
              </label>
              <label className="flex items-center gap-2 font-mono text-xs">
                Accent <input type="color" value={form.accentColor} onChange={(e) => update('accentColor', e.target.value)} className="h-8 w-full" />
              </label>
            </div>
            <input placeholder="SKU" value={form.sku} onChange={(e) => update('sku', e.target.value)} className="input" />
            <textarea placeholder="Description" rows={3} value={form.description} onChange={(e) => update('description', e.target.value)} className="input" />
            <input type="number" placeholder="Stock" required value={form.stock} onChange={(e) => update('stock', e.target.value)} className="input" />

            {error && <p className="font-mono text-xs text-rust">{error}</p>}

            <div className="flex gap-2">
              <button type="submit" className="flex-1 rounded-sm bg-ink py-2.5 font-mono text-xs uppercase tracking-wide text-paper hover:bg-inkSoft">
                {editingId ? 'Save changes' : 'Add product'}
              </button>
              {editingId && (
                <button type="button" onClick={cancelEdit} className="rounded-sm border border-ink/15 px-4 font-mono text-xs uppercase tracking-wide">
                  Cancel
                </button>
              )}
            </div>
          </form>

          <div className="overflow-x-auto border border-ink/10 bg-white">
            <table className="w-full text-left font-mono text-xs">
              <thead className="border-b border-ink/10 bg-paperDark uppercase tracking-wide text-slate">
                <tr>
                  <th className="px-4 py-2">Name</th>
                  <th className="px-4 py-2">Category</th>
                  <th className="px-4 py-2">Price</th>
                  <th className="px-4 py-2">Stock</th>
                  <th className="px-4 py-2"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink/5">
                {products.map((p) => (
                  <tr key={p.id}>
                    <td className="px-4 py-2">{p.name}</td>
                    <td className="px-4 py-2 text-slate">{p.category}</td>
                    <td className="px-4 py-2">${p.salePrice ?? p.price}</td>
                    <td className="px-4 py-2">{p.stock}</td>
                    <td className="space-x-3 px-4 py-2 text-right">
                      <button onClick={() => startEdit(p)} className="text-blueprint underline underline-offset-2">Edit</button>
                      <button onClick={() => handleDelete(p.id)} className="text-rust underline underline-offset-2">Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="overflow-x-auto border border-ink/10 bg-white">
          <table className="w-full text-left font-mono text-xs">
            <thead className="border-b border-ink/10 bg-paperDark uppercase tracking-wide text-slate">
              <tr>
                <th className="px-4 py-2">Order</th>
                <th className="px-4 py-2">Date</th>
                <th className="px-4 py-2">Items</th>
                <th className="px-4 py-2">Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ink/5">
              {orders.map((o) => (
                <tr key={o.id}>
                  <td className="px-4 py-2">#{o.id}</td>
                  <td className="px-4 py-2 text-slate">{new Date(o.placedAt).toLocaleDateString()}</td>
                  <td className="px-4 py-2">{o.items.length}</td>
                  <td className="px-4 py-2">${o.total.toFixed(2)}</td>
                </tr>
              ))}
              {orders.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-4 py-6 text-center text-slate">No orders placed yet.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
