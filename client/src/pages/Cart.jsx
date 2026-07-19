import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import SneakerGlyph from '../components/SneakerGlyph';
import QuantitySelector from '../components/QuantitySelector';

export default function Cart() {
  const { items, updateQuantity, removeItem, subtotal } = useCart();
  const shippingFee = subtotal >= 150 || subtotal === 0 ? 0 : 9.99;
  const tax = Number((subtotal * 0.07).toFixed(2));
  const total = Number((subtotal + shippingFee + tax).toFixed(2));

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center sm:px-6">
        <p className="font-display text-2xl font-semibold">Your cart is empty</p>
        <p className="mt-2 font-mono text-xs text-slate">Find something worth breaking in.</p>
        <Link
          to="/shop"
          className="mt-6 inline-block rounded-sm bg-ink px-6 py-3 font-mono text-sm uppercase tracking-wide text-paper hover:bg-inkSoft"
        >
          Browse sneakers
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <h1 className="mb-8 font-display text-3xl font-bold">Your cart</h1>

      <div className="grid gap-10 lg:grid-cols-[1fr_320px]">
        <div className="divide-y divide-ink/10 border-y border-ink/10">
          {items.map((item) => (
            <div key={item.key} className="flex flex-col gap-4 py-5 sm:flex-row sm:items-center">
              <div
                className="flex h-20 w-24 shrink-0 items-center justify-center rounded-sm"
                style={{ backgroundColor: item.bgColor }}
              >
                <SneakerGlyph
                  stroke="#15171A"
                  accent={item.accentColor}
                  className="h-12 w-16"
                />
              </div>

              <div className="flex-1">
                <p className="font-mono text-[11px] uppercase tracking-wide text-slate">{item.brand}</p>
                <p className="font-display text-base font-semibold">{item.name}</p>
                <p className="font-mono text-xs text-slate">Size {item.size}</p>
              </div>

              <QuantitySelector
                value={item.quantity}
                onChange={(q) => updateQuantity(item.key, q)}
                max={item.maxStock}
              />

              <div className="w-20 text-right font-mono text-sm font-semibold">
                ${(item.unitPrice * item.quantity).toFixed(2)}
              </div>

              <button
                onClick={() => removeItem(item.key)}
                className="font-mono text-xs text-slate underline underline-offset-2 hover:text-rust"
              >
                Remove
              </button>
            </div>
          ))}
        </div>

        <div className="h-fit border border-ink/10 bg-white p-6">
          <h2 className="mb-4 font-mono text-xs uppercase tracking-wide text-slate">Order summary</h2>
          <div className="space-y-2 font-mono text-sm">
            <div className="flex justify-between">
              <span className="text-slate">Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate">Shipping</span>
              <span>{shippingFee === 0 ? 'Free' : `$${shippingFee.toFixed(2)}`}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate">Tax (est.)</span>
              <span>${tax.toFixed(2)}</span>
            </div>
            <div className="mt-3 flex justify-between border-t border-ink/10 pt-3 text-base font-semibold">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>
          {subtotal < 150 && (
            <p className="mt-3 font-mono text-[11px] text-slate">
              Add ${(150 - subtotal).toFixed(2)} more for free shipping.
            </p>
          )}
          <Link
            to="/checkout"
            className="mt-5 block rounded-sm bg-ink py-3 text-center font-mono text-sm uppercase tracking-wide text-paper hover:bg-inkSoft"
          >
            Checkout
          </Link>
        </div>
      </div>
    </div>
  );
}
