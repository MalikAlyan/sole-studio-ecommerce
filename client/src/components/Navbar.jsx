import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const links = [
  { to: '/shop', label: 'Shop' },
  { to: '/shop?category=Runners', label: 'Runners' },
  { to: '/shop?category=Basketball', label: 'Basketball' },
  { to: '/shop?category=Trail', label: 'Trail' },
];

export default function Navbar() {
  const { user, logout } = useAuth();
  const { itemCount } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  function handleSearch(e) {
    e.preventDefault();
    navigate(`/shop?search=${encodeURIComponent(query)}`);
    setQuery('');
    setMenuOpen(false);
  }

  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-paper/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3 sm:px-6">
        <Link to="/" className="flex items-center gap-2 font-display text-lg font-bold tracking-tight text-ink">
          <span className="flex h-7 w-7 items-center justify-center rounded-sm bg-ink font-mono text-sm text-signal">S</span>
          SOLE STUDIO
        </Link>

        <nav className="hidden items-center gap-6 font-mono text-xs uppercase tracking-wide text-inkSoft md:flex">
          {links.map((l) => (
            <NavLink
              key={l.label}
              to={l.to}
              className={({ isActive }) =>
                `border-b-2 pb-0.5 transition-colors hover:text-blueprint ${
                  isActive ? 'border-blueprint text-blueprint' : 'border-transparent'
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <form onSubmit={handleSearch} className="ml-auto hidden flex-1 max-w-xs items-center sm:flex">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search sneakers…"
            className="w-full rounded-sm border border-ink/15 bg-white px-3 py-1.5 font-mono text-xs placeholder:text-slate focus:border-blueprint"
          />
        </form>

        <div className="ml-auto flex items-center gap-3 sm:ml-0">
          {user ? (
            <div className="hidden items-center gap-3 font-mono text-xs md:flex">
              {user.role === 'admin' && (
                <Link to="/admin" className="uppercase tracking-wide text-slate hover:text-blueprint">
                  Admin
                </Link>
              )}
              <Link to="/orders" className="uppercase tracking-wide text-slate hover:text-blueprint">
                Orders
              </Link>
              <button onClick={logout} className="uppercase tracking-wide text-slate hover:text-rust">
                Log out
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              className="hidden font-mono text-xs uppercase tracking-wide text-slate hover:text-blueprint md:block"
            >
              Log in
            </Link>
          )}

          <Link to="/cart" className="relative flex items-center gap-1 rounded-sm border border-ink/15 px-2.5 py-1.5 hover:border-blueprint">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M6 6h15l-1.5 9h-12L6 6Zm0 0L5 3H2" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="9" cy="20" r="1.4" />
              <circle cx="17" cy="20" r="1.4" />
            </svg>
            {itemCount > 0 && (
              <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-blueprint font-mono text-[10px] text-white">
                {itemCount}
              </span>
            )}
          </Link>

          <button
            className="md:hidden"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-ink/10 bg-paper px-4 py-4 md:hidden">
          <form onSubmit={handleSearch} className="mb-4 flex">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search sneakers…"
              className="w-full rounded-sm border border-ink/15 bg-white px-3 py-2 font-mono text-xs"
            />
          </form>
          <nav className="flex flex-col gap-3 font-mono text-xs uppercase tracking-wide">
            {links.map((l) => (
              <Link key={l.label} to={l.to} onClick={() => setMenuOpen(false)}>
                {l.label}
              </Link>
            ))}
            {user ? (
              <>
                {user.role === 'admin' && (
                  <Link to="/admin" onClick={() => setMenuOpen(false)}>
                    Admin
                  </Link>
                )}
                <Link to="/orders" onClick={() => setMenuOpen(false)}>
                  Orders
                </Link>
                <button className="text-left" onClick={() => { logout(); setMenuOpen(false); }}>
                  Log out
                </button>
              </>
            ) : (
              <Link to="/login" onClick={() => setMenuOpen(false)}>
                Log in
              </Link>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
