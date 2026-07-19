import { Link } from 'react-router-dom';
import SneakerGlyph from './SneakerGlyph';

export default function ProductCard({ product }) {
  const onSale = product.salePrice && product.salePrice < product.price;
  const price = product.salePrice ?? product.price;

  return (
    <Link
      to={`/product/${product.id}`}
      className="group relative flex flex-col overflow-hidden rounded-sm border border-ink/10 bg-white transition-shadow hover:shadow-lg"
    >
      {/* Art panel */}
      <div
        className="relative flex h-56 items-center justify-center overflow-hidden"
        style={{ backgroundColor: product.bgColor }}
      >
        <SneakerGlyph
          stroke={product.bgColor === '#181818' || product.bgColor === '#191919' || product.bgColor === '#1E2124' || product.bgColor === '#201C1E' || product.bgColor === '#26282B' ? '#F2F0E9' : '#15171A'}
          accent={product.accentColor}
          className="h-32 w-52 transition-transform duration-300 group-hover:scale-105"
        />

        {onSale && (
          <span className="absolute left-3 top-3 rounded-sm bg-signal px-2 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wide text-ink">
            Sale
          </span>
        )}
        {product.stock <= 10 && (
          <span className="absolute right-3 top-3 rounded-sm bg-ink/85 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wide text-paper">
            Only {product.stock} left
          </span>
        )}

        {/* Signature: spec-sheet overlay slides up on hover */}
        <div className="absolute inset-x-0 bottom-0 translate-y-full bg-ink/95 p-3 font-mono text-[11px] text-paper transition-transform duration-300 ease-out group-hover:translate-y-0">
          <div className="grid grid-cols-2 gap-x-3 gap-y-1">
            <div className="flex justify-between border-b border-paper/20 pb-0.5">
              <span className="text-slate">WT</span>
              <span>{product.specs.weight}</span>
            </div>
            <div className="flex justify-between border-b border-paper/20 pb-0.5">
              <span className="text-slate">DROP</span>
              <span>{product.specs.drop}</span>
            </div>
            <div className="flex justify-between border-b border-paper/20 pb-0.5">
              <span className="text-slate">CUSH</span>
              <span className="truncate">{product.specs.cushion}</span>
            </div>
            <div className="flex justify-between border-b border-paper/20 pb-0.5">
              <span className="text-slate">SKU</span>
              <span className="truncate">{product.sku}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Info */}
      <div className="flex flex-1 flex-col gap-1 p-4">
        <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-wide text-slate">
          <span>{product.brand}</span>
          <span>{product.category}</span>
        </div>
        <h3 className="font-display text-base font-semibold leading-snug text-ink">
          {product.name}
        </h3>
        <p className="font-mono text-xs text-slate">{product.colorway}</p>

        <div className="mt-2 flex items-center justify-between">
          <div className="flex items-baseline gap-2">
            <span className="font-mono text-sm font-semibold text-ink">${price}</span>
            {onSale && (
              <span className="font-mono text-xs text-slate line-through">${product.price}</span>
            )}
          </div>
          <div className="flex items-center gap-1 font-mono text-xs text-slate">
            <span className="text-blueprint">★</span>
            {product.rating}
          </div>
        </div>
      </div>
    </Link>
  );
}
