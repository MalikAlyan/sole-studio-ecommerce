import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import api from '../api/axios';
import SneakerGlyph from '../components/SneakerGlyph';
import StarRating from '../components/StarRating';
import QuantitySelector from '../components/QuantitySelector';
import ProductCard from '../components/ProductCard';
import { useCart } from '../context/CartContext';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addItem } = useCart();
  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);
  const [size, setSize] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    setError('');
    setSize(null);
    api
      .get(`/products/${id}`)
      .then(({ data }) => {
        setProduct(data.product);
        setRelated(data.related);
      })
      .catch(() => setError('This product could not be found.'))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return <div className="py-24 text-center font-mono text-sm text-slate">Loading…</div>;
  }
  if (error || !product) {
    return (
      <div className="py-24 text-center">
        <p className="font-display text-lg font-semibold">{error || 'Product not found'}</p>
        <Link to="/shop" className="mt-3 inline-block font-mono text-xs text-blueprint">
          ← Back to shop
        </Link>
      </div>
    );
  }

  const onSale = product.salePrice && product.salePrice < product.price;
  const price = product.salePrice ?? product.price;
  const isDark = ['#181818', '#191919', '#1E2124', '#201C1E', '#26282B'].includes(product.bgColor);

  function handleAddToCart() {
    if (!size) {
      setError('Please select a size first.');
      return;
    }
    setError('');
    addItem(product, size, quantity);
  }

  function handleBuyNow() {
    if (!size) {
      setError('Please select a size first.');
      return;
    }
    addItem(product, size, quantity);
    navigate('/cart');
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <nav className="mb-6 font-mono text-xs text-slate">
        <Link to="/shop" className="hover:text-blueprint">Shop</Link>
        <span className="mx-1.5">/</span>
        <Link to={`/shop?category=${product.category}`} className="hover:text-blueprint">{product.category}</Link>
        <span className="mx-1.5">/</span>
        <span className="text-ink">{product.name}</span>
      </nav>

      <div className="grid gap-10 md:grid-cols-2">
        {/* Art + spec sheet */}
        <div>
          <div
            className="relative flex h-96 items-center justify-center rounded-sm border border-ink/10"
            style={{ backgroundColor: product.bgColor }}
          >
            <SneakerGlyph
              stroke={isDark ? '#F2F0E9' : '#15171A'}
              accent={product.accentColor}
              className="h-56 w-80"
            />
            {onSale && (
              <span className="absolute left-4 top-4 rounded-sm bg-signal px-2 py-1 font-mono text-xs font-semibold uppercase tracking-wide text-ink">
                Sale
              </span>
            )}
          </div>

          <div className="mt-5 border border-ink/10 bg-white p-5">
            <div className="mb-3 flex items-center justify-between font-mono text-xs uppercase tracking-wide text-slate">
              <span>Spec Sheet</span>
              <span>{product.sku}</span>
            </div>
            <dl className="grid grid-cols-2 gap-y-3 gap-x-4 font-mono text-sm sm:grid-cols-3">
              {Object.entries({
                Weight: product.specs.weight,
                Drop: product.specs.drop,
                Cushion: product.specs.cushion,
                Upper: product.specs.upper,
                Outsole: product.specs.outsole,
                Released: product.specs.releaseYear,
              }).map(([label, value]) => (
                <div key={label}>
                  <dt className="text-[11px] uppercase text-slate">{label}</dt>
                  <dd className="font-semibold">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {/* Info + purchase */}
        <div>
          <p className="font-mono text-xs uppercase tracking-wide text-slate">
            {product.brand} · {product.colorway}
          </p>
          <h1 className="mt-1 font-display text-3xl font-bold">{product.name}</h1>
          <div className="mt-2">
            <StarRating rating={product.rating} count={product.reviewsCount} />
          </div>

          <div className="mt-4 flex items-baseline gap-3">
            <span className="font-mono text-2xl font-semibold">${price}</span>
            {onSale && <span className="font-mono text-base text-slate line-through">${product.price}</span>}
          </div>

          <p className="mt-5 max-w-md font-body text-sm leading-relaxed text-inkSoft">
            {product.description}
          </p>

          <div className="mt-6">
            <div className="mb-2 flex items-center justify-between">
              <h3 className="font-mono text-xs uppercase tracking-wide text-slate">Size (US)</h3>
              <button className="font-mono text-[11px] text-slate underline underline-offset-2">Size guide</button>
            </div>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((s) => (
                <button
                  key={s}
                  onClick={() => { setSize(s); setError(''); }}
                  className={`h-10 w-12 rounded-sm border font-mono text-sm transition-colors ${
                    size === s ? 'border-blueprint bg-blueprint text-white' : 'border-ink/15 hover:border-blueprint'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 flex items-center gap-4">
            <h3 className="font-mono text-xs uppercase tracking-wide text-slate">Qty</h3>
            <QuantitySelector value={quantity} onChange={setQuantity} max={Math.min(10, product.stock)} />
            <span className="font-mono text-xs text-slate">{product.stock} in stock</span>
          </div>

          {error && <p className="mt-4 font-mono text-xs text-rust">{error}</p>}

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <button
              onClick={handleAddToCart}
              className="flex-1 rounded-sm border border-ink px-6 py-3 font-mono text-sm uppercase tracking-wide text-ink transition-colors hover:bg-ink hover:text-paper"
            >
              Add to cart
            </button>
            <button
              onClick={handleBuyNow}
              className="flex-1 rounded-sm bg-ink px-6 py-3 font-mono text-sm uppercase tracking-wide text-paper transition-colors hover:bg-inkSoft"
            >
              Buy now
            </button>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-16 border-t border-ink/10 pt-10">
          <h2 className="mb-6 font-display text-xl font-semibold">You might also like</h2>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
