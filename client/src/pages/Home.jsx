import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import ProductCard from '../components/ProductCard';
import SneakerGlyph from '../components/SneakerGlyph';

const categories = [
  { name: 'Runners', accent: '#2F5EFF' },
  { name: 'Basketball', accent: '#C1443A' },
  { name: 'Trail', accent: '#5C7A4E' },
  { name: 'Skate', accent: '#2F4739' },
  { name: 'Lifestyle', accent: '#8A9A7E' },
];

export default function Home() {
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get('/products', { params: { limit: 100 } })
      .then(({ data }) => setFeatured(data.products.filter((p) => p.featured).slice(0, 8)))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-ink/10 bg-blueprint bg-grid">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-16 sm:px-6 md:grid-cols-2 md:py-24">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-blueprint">
              Five labels. One spec sheet.
            </p>
            <h1 className="mt-4 font-display text-4xl font-bold leading-[1.05] tracking-tight text-ink sm:text-5xl md:text-6xl">
              Every shoe,
              <br />
              measured &amp; made plain.
            </h1>
            <p className="mt-5 max-w-md font-body text-base text-inkSoft">
              Sole Studio curates running, basketball, trail, skate, and lifestyle sneakers from five
              independent labels — and shows you the actual spec sheet before you buy. No marketing fluff,
              just weight, drop, and cushion.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/shop"
                className="rounded-sm bg-ink px-6 py-3 font-mono text-sm uppercase tracking-wide text-paper transition-colors hover:bg-inkSoft"
              >
                Shop all sneakers
              </Link>
              <Link
                to="/shop?sort=newest"
                className="rounded-sm border border-ink px-6 py-3 font-mono text-sm uppercase tracking-wide text-ink transition-colors hover:bg-ink hover:text-paper"
              >
                Newest drops
              </Link>
            </div>
          </div>

          <div className="relative flex items-center justify-center">
            <div className="absolute -inset-6 rounded-sm border border-dashed border-ink/20" />
            <div className="relative w-full max-w-sm border border-ink/15 bg-paper p-6">
              <div className="mb-4 flex items-center justify-between font-mono text-[11px] uppercase tracking-wide text-slate">
                <span>Spec Sheet — Preview</span>
                <span>SKU: ARC-TR-500</span>
              </div>
              <SneakerGlyph stroke="#15171A" accent="#2F5EFF" className="h-40 w-full" />
              <div className="mt-4 grid grid-cols-3 gap-2 border-t border-ink/10 pt-3 font-mono text-[11px]">
                <div>
                  <div className="text-slate">WEIGHT</div>
                  <div className="font-semibold">198 g</div>
                </div>
                <div>
                  <div className="text-slate">DROP</div>
                  <div className="font-semibold">8 mm</div>
                </div>
                <div>
                  <div className="text-slate">PLATE</div>
                  <div className="font-semibold">Carbon</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Category strip */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="mb-6 flex items-baseline justify-between">
          <h2 className="font-display text-xl font-semibold">Shop by category</h2>
          <Link to="/shop" className="font-mono text-xs uppercase tracking-wide text-slate hover:text-blueprint">
            View all →
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
          {categories.map((c) => (
            <Link
              key={c.name}
              to={`/shop?category=${c.name}`}
              className="group flex flex-col items-center gap-3 rounded-sm border border-ink/10 bg-white p-5 text-center transition-transform hover:-translate-y-0.5 hover:shadow-md"
            >
              <SneakerGlyph stroke="#15171A" accent={c.accent} className="h-14 w-20" />
              <span className="font-mono text-xs uppercase tracking-wide">{c.name}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured products */}
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <div className="mb-6 flex items-baseline justify-between">
          <h2 className="font-display text-xl font-semibold">Featured this week</h2>
          <Link to="/shop" className="font-mono text-xs uppercase tracking-wide text-slate hover:text-blueprint">
            View all →
          </Link>
        </div>
        {loading ? (
          <div className="py-16 text-center font-mono text-sm text-slate">Loading products…</div>
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </section>

      {/* Value props */}
      <section className="border-t border-ink/10 bg-white">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 py-14 sm:px-6 md:grid-cols-3">
          {[
            { title: 'Free shipping over $150', body: 'Flat $9.99 under that — no surprise fees at checkout.' },
            { title: 'Real spec sheets', body: 'Weight, drop, cushion, and outsole for every single pair.' },
            { title: '30-day returns', body: 'Wear them indoors, run in them, decide with confidence.' },
          ].map((v) => (
            <div key={v.title} className="border-l-2 border-blueprint pl-4">
              <h3 className="font-display text-base font-semibold">{v.title}</h3>
              <p className="mt-1 font-body text-sm text-slate">{v.body}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
