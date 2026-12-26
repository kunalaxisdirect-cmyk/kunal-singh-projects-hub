import { Link } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {

  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] py-10 mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 text-xs text-[var(--text-muted)]">
        <div className="space-y-1.5">
          <div className="font-semibold text-[var(--text-main)] text-sm">{SITE_CONFIG.brandName}</div>
          <p className="flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
            Public portfolio hosted on Cloudflare Pages (₹0). Private bot infrastructure isolated via Tailscale.
          </p>
          <p>© {CURRENT_YEAR} {SITE_CONFIG.ownerName}. All rights reserved.</p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <Link to="/" className="hover:text-sky-400 transition-colors">Home</Link>
          <Link to="/projects/" className="hover:text-sky-400 transition-colors">Projects</Link>
          <Link to="/technology/" className="hover:text-sky-400 transition-colors">Technology</Link>
          <Link to="/about/" className="hover:text-sky-400 transition-colors">About</Link>
          <Link to="/contact/" className="hover:text-sky-400 transition-colors">Contact</Link>
          <Link to="/privacy/" className="hover:text-sky-400 transition-colors">Privacy Policy</Link>
        </nav>
      </div>
    </footer>
  );
}
