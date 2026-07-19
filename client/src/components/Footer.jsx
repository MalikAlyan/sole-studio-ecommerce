export default function Footer() {
  return (
    <footer className="mt-24 border-t border-ink/10 bg-ink text-paper">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2 font-display text-lg font-bold">
            <span className="flex h-7 w-7 items-center justify-center rounded-sm bg-signal font-mono text-sm text-ink">S</span>
            SOLE STUDIO
          </div>
          <p className="mt-3 max-w-xs font-body text-sm text-slate">
            An independent marketplace carrying five in-house labels — Strata, Arc, Forge, GRVL, and Nimbus —
            across running, basketball, trail, skate, and lifestyle.
          </p>
        </div>

        <div>
          <h4 className="font-mono text-xs uppercase tracking-wide text-slate">Shop</h4>
          <ul className="mt-3 space-y-2 text-sm">
            <li><a href="/shop?category=Runners" className="hover:text-signal">Runners</a></li>
            <li><a href="/shop?category=Basketball" className="hover:text-signal">Basketball</a></li>
            <li><a href="/shop?category=Trail" className="hover:text-signal">Trail</a></li>
            <li><a href="/shop?category=Skate" className="hover:text-signal">Skate</a></li>
            <li><a href="/shop?category=Lifestyle" className="hover:text-signal">Lifestyle</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-mono text-xs uppercase tracking-wide text-slate">Account</h4>
          <ul className="mt-3 space-y-2 text-sm">
            <li><a href="/orders" className="hover:text-signal">Order history</a></li>
            <li><a href="/cart" className="hover:text-signal">Cart</a></li>
            <li><a href="/login" className="hover:text-signal">Log in</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-mono text-xs uppercase tracking-wide text-slate">Spec Sheet</h4>
          <p className="mt-3 font-mono text-xs leading-relaxed text-slate">
            Hover any product tile to see weight, drop, cushioning,<br className="hidden sm:block" /> and SKU — every shoe, no guesswork.
          </p>
        </div>
      </div>
      <div className="border-t border-paper/10 px-4 py-4 text-center font-mono text-[11px] text-slate sm:px-6">
        © {new Date().getFullYear()} Sole Studio. A demo project — not a real store.
      </div>
    </footer>
  );
}
