import { Link } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] glass-panel py-10 mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-6">
        {/* Floating Magnifying Dock */}
        <div className="flex justify-center">
          <div className="glass-panel bg-[var(--bg-card)] border border-[var(--border-subtle)] rounded-2xl px-4 py-2.5 flex flex-wrap items-center justify-center gap-2 sm:gap-3 shadow-xl text-xs font-bold">
            <Link to="/" className="dock-item px-3 py-1.5 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)]">
              Home
            </Link>
            <Link
              to="/portal/"
              className="dock-item px-3 py-1.5 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-600 text-white shadow"
            >
              Biodata Portal
            </Link>
            <Link
              to="/projects/"
              className="dock-item px-3 py-1.5 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)]"
            >
              11 Systems
            </Link>
            <Link
              to="/technology/"
              className="dock-item px-3 py-1.5 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)]"
            >
              Architecture
            </Link>
            <Link
              to="/about/"
              className="dock-item px-3 py-1.5 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)]"
            >
              About
            </Link>
            <Link
              to="/contact/"
              className="dock-item px-3 py-1.5 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)]"
            >
              Contact
            </Link>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs text-[var(--text-muted)] pt-2 border-t border-[var(--border-subtle)]">
          <div className="space-y-1">
            <div className="font-semibold text-[var(--text-main)] text-sm">{SITE_CONFIG.brandName}</div>
            <p className="flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
              Public portfolio hosted on Cloudflare (₹0). Private bot infrastructure isolated via Tailscale.
            </p>
            <p>© {CURRENT_YEAR} {SITE_CONFIG.ownerName}. All rights reserved.</p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link to="/" className="hover:text-sky-400 transition-colors">Home</Link>
            <Link to="/portal/" className="hover:text-sky-400 transition-colors">Biodata Portal</Link>
            <Link to="/projects/" className="hover:text-sky-400 transition-colors">Projects</Link>
            <Link to="/technology/" className="hover:text-sky-400 transition-colors">Technology</Link>
            <Link to="/about/" className="hover:text-sky-400 transition-colors">About</Link>
            <Link to="/contact/" className="hover:text-sky-400 transition-colors">Contact</Link>
            <Link to="/privacy/" className="hover:text-sky-400 transition-colors">Privacy Policy</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
