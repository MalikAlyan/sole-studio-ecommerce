export default function QuantitySelector({ value, onChange, max = 10 }) {
  return (
    <div className="flex items-center border border-ink/15">
      <button
        type="button"
        onClick={() => onChange(Math.max(1, value - 1))}
        className="h-9 w-9 font-mono text-sm hover:bg-ink/5"
        aria-label="Decrease quantity"
      >
        −
      </button>
      <span className="w-10 text-center font-mono text-sm">{value}</span>
      <button
        type="button"
        onClick={() => onChange(Math.min(max, value + 1))}
        className="h-9 w-9 font-mono text-sm hover:bg-ink/5"
        aria-label="Increase quantity"
      >
        +
      </button>
    </div>
  );
}
