import { useCart } from '../context/CartContext';

export default function Toast() {
  const { toast } = useCart();
  if (!toast) return null;

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-6 z-50 flex justify-center px-4">
      <div className="pointer-events-auto flex items-center gap-2 rounded-sm border border-signal/40 bg-ink px-4 py-3 font-mono text-xs text-paper shadow-lg">
        <span className="text-signal">✓</span>
        {toast}
      </div>
    </div>
  );
}
