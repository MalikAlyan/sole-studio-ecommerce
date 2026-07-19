import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import api from '../api/axios';
import ProductCard from '../components/ProductCard';

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [data, setData] = useState({ products: [], categories: [], brands: [], totalPages: 1 });
  const [loading, setLoading] = useState(true);

  const search = searchParams.get('search') || '';
  const category = searchParams.get('category') || 'All';
  const brand = searchParams.get('brand') || 'All';
  const sort = searchParams.get('sort') || '';
  const page = Number(searchParams.get('page') || 1);

  useEffect(() => {
    setLoading(true);
    api
      .get('/products', { params: { search, category, brand, sort, page, limit: 8 } })
      .then(({ data }) => setData(data))
      .finally(() => setLoading(false));
  }, [search, category, brand, sort, page]);

  function updateParam(key, value) {
    const next = new URLSearchParams(searchParams);
    if (value && value !== 'All') next.set(key, value);
    else next.delete(key);
    next.delete('page');
    setSearchParams(next);
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <div className="mb-8 flex flex-col gap-2 border-b border-ink/10 pb-6">
        <p className="font-mono text-xs uppercase tracking-wide text-slate">
          {data.total ?? 0} sneakers
        </p>
        <h1 className="font-display text-3xl font-bold">
          {search ? `Results for “${search}”` : category !== 'All' ? category : 'Shop all sneakers'}
        </h1>
      </div>

      <div className="grid gap-8 md:grid-cols-[220px_1fr]">
        {/* Filters */}
        <aside className="space-y-6">
          <div>
            <h3 className="mb-2 font-mono text-xs uppercase tracking-wide text-slate">Category</h3>
            <div className="flex flex-wrap gap-2 md:flex-col md:gap-1">
              {['All', ...data.categories].map((c) => (
                <button
                  key={c}
                  onClick={() => updateParam('category', c)}
                  className={`rounded-sm px-2.5 py-1 text-left font-mono text-xs uppercase tracking-wide transition-colors md:px-0 md:py-0.5 ${
                    category === c ? 'text-blueprint' : 'text-inkSoft hover:text-blueprint'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-2 font-mono text-xs uppercase tracking-wide text-slate">Brand</h3>
            <div className="flex flex-wrap gap-2 md:flex-col md:gap-1">
              {['All', ...data.brands].map((b) => (
                <button
                  key={b}
                  onClick={() => updateParam('brand', b)}
                  className={`rounded-sm px-2.5 py-1 text-left font-mono text-xs uppercase tracking-wide transition-colors md:px-0 md:py-0.5 ${
                    brand === b ? 'text-blueprint' : 'text-inkSoft hover:text-blueprint'
                  }`}
                >
                  {b}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-2 font-mono text-xs uppercase tracking-wide text-slate">Sort by</h3>
            <select
              value={sort}
              onChange={(e) => updateParam('sort', e.target.value)}
              className="w-full rounded-sm border border-ink/15 bg-white px-2 py-1.5 font-mono text-xs"
            >
              <option value="">Relevance</option>
              <option value="price-asc">Price: low to high</option>
              <option value="price-desc">Price: high to low</option>
              <option value="rating">Top rated</option>
              <option value="newest">Newest</option>
            </select>
          </div>
        </aside>

        {/* Grid */}
        <div>
          {loading ? (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="h-80 animate-pulse rounded-sm bg-ink/5" />
              ))}
            </div>
          ) : data.products.length === 0 ? (
            <div className="py-24 text-center">
              <p className="font-display text-lg font-semibold">No sneakers match those filters</p>
              <p className="mt-1 font-mono text-xs text-slate">Try clearing a filter or searching a different term.</p>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {data.products.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>

              {data.totalPages > 1 && (
                <div className="mt-10 flex items-center justify-center gap-2 font-mono text-xs">
                  {Array.from({ length: data.totalPages }, (_, i) => i + 1).map((p) => (
                    <button
                      key={p}
                      onClick={() => {
                        const next = new URLSearchParams(searchParams);
                        next.set('page', p);
                        setSearchParams(next);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className={`h-8 w-8 rounded-sm border ${
                        page === p ? 'border-blueprint bg-blueprint text-white' : 'border-ink/15 hover:border-blueprint'
                      }`}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
