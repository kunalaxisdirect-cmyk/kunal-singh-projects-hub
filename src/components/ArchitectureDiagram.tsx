import { Globe, Lock, Server, Shield } from 'lucide-react';

export function ArchitectureDiagram() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Public Zone */}
      <div className="p-6 rounded-2xl border border-emerald-500/30 bg-[var(--bg-card)]">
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
              <strong>Cloudflare Pages (*.pages.dev)</strong> — Prerendered static HTML, free HTTPS, global CDN, and security headers.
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

      {/* Private Zone */}
      <div className="p-6 rounded-2xl border border-amber-500/30 bg-[var(--bg-card)]">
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
                <strong>Android Phone Server</strong> — Dedicated local runtime hosting Python and Node.js automation bots.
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
  );
}
