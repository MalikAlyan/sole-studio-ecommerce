import { Link } from 'react-router-dom';
import SneakerGlyph from '../components/SneakerGlyph';

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-lg flex-col items-center px-4 py-24 text-center sm:px-6">
      <SneakerGlyph stroke="#15171A" accent="#A5573A" className="h-28 w-40 opacity-60" />
      <p className="mt-6 font-mono text-xs uppercase tracking-wide text-slate">Error 404</p>
      <h1 className="mt-2 font-display text-2xl font-bold">This page walked off the shelf</h1>
      <p className="mt-2 font-mono text-xs text-slate">The page you're looking for doesn't exist.</p>
      <Link to="/" className="mt-6 rounded-sm bg-ink px-6 py-3 font-mono text-sm uppercase tracking-wide text-paper hover:bg-inkSoft">
        Back to home
      </Link>
    </div>
  );
}
