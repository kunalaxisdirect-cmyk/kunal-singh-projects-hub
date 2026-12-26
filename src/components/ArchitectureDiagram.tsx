import { Globe, Lock, Server, Shield } from 'lucide-react';

export function ArchitectureDiagram() {
  return (
    <div className="space-y-6">
      {/* Animated SVG Ecosystem Flow Figure */}
      <div className="p-5 sm:p-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] overflow-x-auto">
        <div className="text-xs font-semibold text-sky-500 dark:text-sky-400 mb-3 uppercase tracking-wider">
          Live Ecosystem Signal &amp; Isolation Figure
        </div>
        <svg
          viewBox="0 0 840 220"
          className="w-full min-w-[620px] h-auto"
          role="img"
          aria-label="Public Cloudflare Hub and Private Tailscale Core Server Architecture Diagram"
        >
          <defs>
            <linearGradient id="pubGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#10b981" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#0ea5e9" stopOpacity="0.12" />
            </linearGradient>
            <linearGradient id="privGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#6366f1" stopOpacity="0.14" />
            </linearGradient>
          </defs>

          {/* Zone Backgrounds */}
          <rect x="12" y="14" width="380" height="192" rx="16" fill="url(#pubGrad)" stroke="#10b981" strokeOpacity="0.45" />
          <rect x="448" y="14" width="380" height="192" rx="16" fill="url(#privGrad)" stroke="#f59e0b" strokeOpacity="0.45" />

          {/* Zone Labels */}
          <text x="30" y="38" fill="#34d399" fontSize="12" fontWeight="700">PUBLIC INTERNET (₹0 • GOOGLE INDEXED)</text>
          <text x="466" y="38" fill="#fbbf24" fontSize="12" fontWeight="700">PRIVATE MESH (TAILSCALE • ZERO EXPOSURE)</text>

          {/* Public Nodes */}
          <rect x="30" y="62" width="145" height="58" rx="10" fill="rgba(15,23,42,0.75)" stroke="#38bdf8" strokeOpacity="0.5" />
          <text x="102" y="88" textAnchor="middle" fill="#f8fafc" fontSize="12" fontWeight="700">Google Search</text>
          <text x="102" y="106" textAnchor="middle" fill="#94a3b8" fontSize="11">Sitemap + JSON-LD</text>

          <rect x="225" y="62" width="148" height="58" rx="10" fill="rgba(15,23,42,0.75)" stroke="#10b981" strokeOpacity="0.6" />
          <text x="299" y="88" textAnchor="middle" fill="#f8fafc" fontSize="12" fontWeight="700">Cloudflare Hub</text>
          <text x="299" y="106" textAnchor="middle" fill="#94a3b8" fontSize="11">13 Prerendered Routes</text>

          <rect x="115" y="138" width="180" height="48" rx="10" fill="rgba(15,23,42,0.75)" stroke="#38bdf8" strokeOpacity="0.4" />
          <text x="205" y="160" textAnchor="middle" fill="#f8fafc" fontSize="12" fontWeight="600">GitHub Repository</text>
          <text x="205" y="176" textAnchor="middle" fill="#94a3b8" fontSize="11">Versioned React + Vite</text>

          {/* Animated Flow Lines (Public) */}
          <line x1="175" y1="91" x2="225" y2="91" stroke="#38bdf8" strokeWidth="2.5" className="animate-dash-flow" />
          <line x1="205" y1="138" x2="265" y2="120" stroke="#10b981" strokeWidth="2" className="animate-dash-flow" />

          {/* Security Firewall Barrier */}
          <line x1="420" y1="24" x2="420" y2="196" stroke="#ef4444" strokeWidth="2" strokeDasharray="4 4" />
          <circle cx="420" cy="110" r="15" fill="#1e293b" stroke="#ef4444" strokeWidth="2" />
          <text x="420" y="114" textAnchor="middle" fill="#f87171" fontSize="12" fontWeight="700">✕</text>

          {/* Private Nodes */}
          <rect x="466" y="62" width="155" height="58" rx="10" fill="rgba(15,23,42,0.75)" stroke="#f59e0b" strokeOpacity="0.6" />
          <text x="543" y="88" textAnchor="middle" fill="#f8fafc" fontSize="12" fontWeight="700">Core Phone Server</text>
          <text x="543" y="106" textAnchor="middle" fill="#94a3b8" fontSize="11">Tailscale Encrypted</text>

          <rect x="655" y="56" width="155" height="44" rx="10" fill="rgba(15,23,42,0.75)" stroke="#818cf8" strokeOpacity="0.6" />
          <text x="732" y="82" textAnchor="middle" fill="#f8fafc" fontSize="11" fontWeight="700">JSM Biodata &amp; HR</text>

          <rect x="655" y="112" width="155" height="44" rx="10" fill="rgba(15,23,42,0.75)" stroke="#818cf8" strokeOpacity="0.6" />
          <text x="732" y="138" textAnchor="middle" fill="#f8fafc" fontSize="11" fontWeight="700">JARVIS &amp; Trading</text>

          <rect x="495" y="142" width="130" height="44" rx="10" fill="rgba(15,23,42,0.75)" stroke="#38bdf8" strokeOpacity="0.5" />
          <text x="560" y="168" textAnchor="middle" fill="#f8fafc" fontSize="11" fontWeight="600">Colab / Drive Sync</text>

          {/* Animated Flow Lines (Private) */}
          <line x1="621" y1="84" x2="655" y2="78" stroke="#f59e0b" strokeWidth="2.5" className="animate-dash-flow" />
          <line x1="621" y1="100" x2="655" y2="132" stroke="#818cf8" strokeWidth="2.5" className="animate-dash-flow" />
          <line x1="550" y1="120" x2="550" y2="142" stroke="#38bdf8" strokeWidth="2" className="animate-dash-flow" />
        </svg>
      </div>

      {/* 2-Zone Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="p-6 rounded-2xl border border-emerald-500/30 bg-[var(--bg-card)] hover:border-emerald-400/60 transition-colors">
          <div className="flex items-center justify-between gap-2 mb-4">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 text-xs font-semibold">
              <Globe className="w-3.5 h-3.5" />
              PUBLIC ZONE (INTERNET)
            </span>
            <span className="text-xs text-[var(--text-muted)]">₹0 • Google Searchable</span>
          </div>

          <ol className="space-y-3 text-sm">
            <li className="flex items-start gap-2.5">
              <span className="text-emerald-500 font-bold">1.</span>
              <div>
                <strong>GitHub Repository</strong> — Version-controlled React + TypeScript source and data-driven project registry.
              </div>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="text-emerald-500 font-bold">2.</span>
              <div>
                <strong>Cloudflare Public Hosting</strong> — Prerendered static HTML, free HTTPS, global CDN, and security headers.
              </div>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="text-emerald-500 font-bold">3.</span>
              <div>
                <strong>Google Search Console</strong> — XML sitemap, robots.txt, canonical URLs, and JSON-LD structured data.
              </div>
            </li>
          </ol>
        </div>

        <div className="p-6 rounded-2xl border border-amber-500/30 bg-[var(--bg-card)] hover:border-amber-400/60 transition-colors">
          <div className="flex items-center justify-between gap-2 mb-4">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-amber-500/15 text-amber-600 dark:text-amber-400 text-xs font-semibold">
              <Lock className="w-3.5 h-3.5" />
              PRIVATE ZONE (TAILSCALE MESH)
            </span>
            <span className="text-xs text-[var(--text-muted)]">Zero Public Exposure</span>
          </div>

          <ol className="space-y-3 text-sm">
            <li className="flex items-start gap-2.5">
              <span className="text-amber-500 font-bold">1.</span>
              <div className="flex items-start gap-1.5">
                <Server className="w-4 h-4 text-amber-500 mt-0.5 shrink-0" />
                <span>
                  <strong>Android Phone Server</strong> — Dedicated local runtime hosting JSM Biodata Studio, Collector, and bots.
                </span>
              </div>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="text-amber-500 font-bold">2.</span>
              <div className="flex items-start gap-1.5">
                <Shield className="w-4 h-4 text-amber-500 mt-0.5 shrink-0" />
                <span>
                  <strong>Tailscale Private Network</strong> — Encrypted peer-to-peer access only for authorized devices; never exposed publicly.
                </span>
              </div>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="text-amber-500 font-bold">3.</span>
              <div>
                <strong>Isolated Bot Controls</strong> — Trading, JARVIS, and JSM HR workflows remain completely unreachable from public visitors.
              </div>
            </li>
          </ol>
        </div>
      </div>
    </div>
  );
}
