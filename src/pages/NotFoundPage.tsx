import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';

export function NotFoundPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-24 text-center space-y-4">
      <div className="text-5xl font-extrabold text-sky-500">404</div>
      <h1 className="text-2xl font-bold">Page Not Found</h1>
      <p className="text-sm text-[var(--text-muted)]">
        The page you are looking for does not exist or may have been moved.
      </p>
      <div className="pt-2">
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-sky-500 text-slate-950 font-semibold text-sm"
        >
          <Home className="w-4 h-4" />
          Return Home
        </Link>
      </div>
    </div>
  );
}
