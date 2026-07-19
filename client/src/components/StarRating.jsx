export default function StarRating({ rating, count }) {
  const stars = Array.from({ length: 5 }, (_, i) => i < Math.round(rating));
  return (
    <div className="flex items-center gap-1.5">
      <div className="flex text-blueprint">
        {stars.map((filled, i) => (
          <span key={i} className={filled ? '' : 'text-ink/15'}>
            ★
          </span>
        ))}
      </div>
      <span className="font-mono text-xs text-slate">
        {rating} {count != null && `(${count})`}
      </span>
    </div>
  );
}
