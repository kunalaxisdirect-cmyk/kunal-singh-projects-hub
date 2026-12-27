import { useEffect, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { ArrowUpRight, Menu, Moon, Search, Sun, X } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { PROJECTS } from '../data/projects';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [cmdQuery, setCmdQuery] = useState('');
  const navigate = useNavigate();

  const [isDark, setIsDark] = useState(() => {
    if (typeof window === 'undefined') return true;
    const saved = localStorage.getItem('kph-theme');
    return saved ? saved === 'dark' : true;
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      localStorage.setItem('kph-theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('kph-theme', 'light');
    }
  }, [isDark]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setCmdOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const filteredProjects = PROJECTS.filter((p) => {
    const q = cmdQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      p.name.toLowerCase().includes(q) ||
      p.shortDescription.toLowerCase().includes(q) ||
      p.technologies.some((t) => t.toLowerCase().includes(q))
    );
  });

  return (
    <>
      <header className="sticky top-3 z-40 px-3 sm:px-6">
        <div className="max-w-6xl mx-auto rounded-full glass-panel bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-xl px-4 h-14 flex items-center justify-between gap-3">
          <Link
            to="/"
            className="flex items-center gap-2.5 font-extrabold tracking-tight text-xs sm:text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-full"
          >
            <span className="w-8 h-8 rounded-full bg-gradient-to-tr from-cyan-400 via-blue-500 to-purple-600 flex items-center justify-center text-white font-mono text-xs shadow-lg shadow-sky-500/25">
              {SITE_CONFIG.shortMark}
            </span>
            <span>
              KUNAL SINGH <span className="kinetic-text">PROJECT HUB</span>
            </span>
          </Link>

          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-5 text-xs font-semibold">
            {SITE_CONFIG.navLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `transition-colors ${
                    isActive
                      ? 'text-sky-500 dark:text-sky-400 font-bold'
                      : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setCmdQuery('');
                setCmdOpen(true);
              }}
              aria-label="Open command search"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-xs font-semibold text-[var(--text-muted)] hover:border-sky-400/60 transition-all cursor-pointer"
            >
              <Search className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Search</span>
              <kbd className="hidden sm:inline px-1.5 py-0.5 rounded bg-[var(--bg-card)] border border-[var(--border-subtle)] font-mono text-[10px] text-sky-400">
                ⌘K
              </kbd>
            </button>

            <button
              type="button"
              onClick={() => setIsDark((prev) => !prev)}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-xs font-semibold hover:border-sky-400/60 transition-all cursor-pointer"
            >
              {isDark ? <Sun className="w-3.5 h-3.5 text-amber-400" /> : <Moon className="w-3.5 h-3.5 text-sky-600" />}
              <span className="hidden sm:inline">{isDark ? 'Light' : 'Dark'}</span>
            </button>

            <Link
              to="/portal/"
              className="hidden sm:inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 text-white text-xs font-extrabold shadow-lg shadow-sky-500/25 hover:opacity-95 transition-opacity"
            >
              Portal
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="md:hidden p-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] cursor-pointer"
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <nav
            aria-label="Mobile navigation"
            className="md:hidden max-w-6xl mx-auto mt-2 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] glass-panel px-4 py-3 space-y-1 shadow-xl"
          >
            {SITE_CONFIG.navLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `block px-3 py-2 rounded-xl text-sm font-medium ${
                    isActive
                      ? 'bg-sky-500/15 text-sky-500 dark:text-sky-400 font-bold'
                      : 'text-[var(--text-muted)] hover:text-[var(--text-main)]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        )}
      </header>

      {/* Ctrl+K Command Palette */}
      {cmdOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-start justify-center p-4 pt-16"
          onClick={() => setCmdOpen(false)}
        >
          <div
            className="w-full max-w-lg rounded-2xl border border-sky-400/50 bg-[var(--bg-card)] glass-panel shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-2 px-4 py-3 border-b border-[var(--border-subtle)]">
              <span className="text-xs font-mono text-sky-400 font-bold">⌘K</span>
              <input
                autoFocus
                type="text"
                value={cmdQuery}
                onChange={(e) => setCmdQuery(e.target.value)}
                placeholder="Jump to any of 11 systems or pages..."
                className="w-full bg-transparent text-xs focus:outline-none text-[var(--text-main)] placeholder:text-[var(--text-muted)]"
              />
              <button
                type="button"
                onClick={() => setCmdOpen(false)}
                className="px-2 py-0.5 rounded border border-[var(--border-subtle)] text-[11px] text-[var(--text-muted)] cursor-pointer"
              >
                ESC
              </button>
            </div>
            <div className="max-h-72 overflow-y-auto p-2 space-y-1">
              {filteredProjects.map((p) => (
                <button
                  key={p.slug}
                  type="button"
                  onClick={() => {
                    setCmdOpen(false);
                    navigate(p.route);
                  }}
                  className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-sky-500/15 text-left cursor-pointer transition-colors"
                >
                  <div>
                    <div className="text-xs font-bold text-[var(--text-main)]">{p.name}</div>
                    <div className="text-[11px] text-[var(--text-muted)]">{p.technologies.slice(0, 3).join(' • ')}</div>
                  </div>
                  <span className="text-xs font-semibold text-sky-400">Open ↗</span>
                </button>
              ))}
              {filteredProjects.length === 0 && (
                <div className="p-4 text-center text-xs text-[var(--text-muted)]">No matching systems found.</div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
