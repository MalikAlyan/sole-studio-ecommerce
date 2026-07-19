import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import api from '../api/axios';

export default function Orders() {
  const location = useLocation();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const justPlaced = location.state?.justPlaced;

  useEffect(() => {
    api
      .get('/orders')
      .then(({ data }) => setOrders(data.orders))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <h1 className="mb-2 font-display text-3xl font-bold">Order history</h1>

      {justPlaced && (
        <p className="mb-6 rounded-sm border border-signal/50 bg-signal/10 px-4 py-3 font-mono text-xs text-ink">
          ✓ Order #{justPlaced} confirmed — thanks for shopping with Sole Studio.
        </p>
      )}

      {loading ? (
        <p className="font-mono text-xs text-slate">Loading orders…</p>
      ) : orders.length === 0 ? (
        <div className="py-16 text-center">
          <p className="font-display text-lg font-semibold">No orders yet</p>
          <Link to="/shop" className="mt-3 inline-block font-mono text-xs text-blueprint">
            Start shopping →
          </Link>
        </div>
      ) : (
        <div className="space-y-6">
          {orders.map((o) => (
            <div key={o.id} className="border border-ink/10 bg-white">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ink/10 bg-paperDark px-5 py-3 font-mono text-xs">
                <span>Order #{o.id}</span>
                <span className="text-slate">{new Date(o.placedAt).toLocaleDateString()}</span>
                <span className="uppercase text-blueprint">{o.status}</span>
                <span className="font-semibold">${o.total.toFixed(2)}</span>
              </div>
              <ul className="divide-y divide-ink/5 px-5">
                {o.items.map((item, i) => (
                  <li key={i} className="flex justify-between py-2 font-mono text-xs">
                    <span>{item.name} · size {item.size} × {item.quantity}</span>
                    <span>${(item.unitPrice * item.quantity).toFixed(2)}</span>
                  </li>
                ))}
              </ul>
              <div className="px-5 py-3 font-mono text-[11px] text-slate">
                Shipping to {o.shipping.address}, {o.shipping.city} {o.shipping.zip}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
