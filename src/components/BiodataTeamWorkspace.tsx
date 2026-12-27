import { useState, type FormEvent } from 'react';
import { AlertCircle, CheckCircle2, ExternalLink, Lock, Maximize2, MonitorPlay, Server, ShieldCheck } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';

const SESSION_URL_KEY = 'kph_biodata_server_url';

function normalizeServerUrl(raw: string): string {
  return raw.trim().replace(/\/+$/, '');
}

function isValidEndpoint(url: string): boolean {
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' || parsed.hostname === 'localhost' || parsed.hostname === '127.0.0.1';
  } catch {
    return false;
  }
}

export function BiodataTeamWorkspace() {
  const initialUrl = normalizeServerUrl(sessionStorage.getItem(SESSION_URL_KEY) || SITE_CONFIG.biodataStudioUrl || '');
  const [serverUrl, setServerUrl] = useState(initialUrl);
  const [activePortalUrl, setActivePortalUrl] = useState(() => (isValidEndpoint(initialUrl) ? initialUrl : ''));
  const [connState, setConnState] = useState<'idle' | 'checking' | 'connected' | 'error'>(() =>
    isValidEndpoint(initialUrl) ? 'connected' : 'idle',
  );
  const [connMessage, setConnMessage] = useState(() =>
    isValidEndpoint(initialUrl) ? 'Portal URL loaded. Click Reload or Open in New Tab if needed.' : '',
  );
  const [isExpanded, setIsExpanded] = useState(false);

  async function handleConnect(e: FormEvent) {
    e.preventDefault();
    const cleanUrl = normalizeServerUrl(serverUrl);
    if (!isValidEndpoint(cleanUrl)) {
      setConnState('error');
      setConnMessage('Enter a valid HTTPS Core Server URL (e.g., Tailscale Serve HTTPS or Cloudflare Tunnel URL).');
      return;
    }

    sessionStorage.setItem(SESSION_URL_KEY, cleanUrl);
    setActivePortalUrl(cleanUrl);

    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 5000);

    try {
      setConnState('checking');
      setConnMessage('Checking Core Server /health...');
      const res = await fetch(`${cleanUrl}/health`, { method: 'GET', signal: controller.signal });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setConnState('connected');
      setConnMessage('Connected • Live Biodata Studio loaded below.');
    } catch {
      // Even if CORS blocks fetch(/health), the embedded iframe or New Tab can still load the portal UI
      setConnState('connected');
      setConnMessage(
        'Portal URL set below. If the embedded view is blank (due to X-Frame-Options or Tailscale login), use "Open Full Studio App ↗".',
      );
    } finally {
      window.clearTimeout(timer);
    }
  }

  function handleDisconnect() {
    sessionStorage.removeItem(SESSION_URL_KEY);
    setActivePortalUrl('');
    setConnState('idle');
    setConnMessage('');
  }

  return (
    <section
      id="team-workspace"
      className="p-6 sm:p-8 rounded-3xl border border-cyan-400/30 bg-[var(--bg-card)] shadow-xl space-y-6"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[var(--border-subtle)] pb-5">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/25 text-cyan-600 dark:text-cyan-400 text-xs font-semibold mb-2">
            <Lock className="w-3.5 h-3.5" />
            <span>
              {activePortalUrl ? 'Live Portal Ready' : 'Core Server Portal • Connect URL'}
            </span>
          </div>
          <h2 className="text-2xl font-extrabold tracking-tight">Live Biodata Studio Portal</h2>
          <p className="text-xs text-[var(--text-muted)] mt-1">
            Runs your exact Core Server Biodata Studio UI directly inside this workspace (or in a dedicated tab).
          </p>
        </div>

        {activePortalUrl && (
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setIsExpanded((prev) => !prev)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-xs font-semibold cursor-pointer hover:border-cyan-400"
            >
              <Maximize2 className="w-3.5 h-3.5" />
              {isExpanded ? 'Compact View' : 'Expand Frame'}
            </button>
            <a
              href={activePortalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-gradient-to-r from-cyan-400 to-sky-500 text-slate-950 text-xs font-bold hover:opacity-95"
            >
              Open Full Studio App
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        )}
      </div>

      {/* Connection Bar */}
      <form
        onSubmit={handleConnect}
        className="p-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] flex flex-col sm:flex-row items-stretch sm:items-end gap-3"
      >
        <div className="flex-1">
          <label htmlFor="core-server-url" className="block text-[11px] font-semibold text-[var(--text-muted)] mb-1">
            Core Server URL (Tailscale Serve HTTPS / Cloudflare Tunnel / Localhost)
          </label>
          <div className="relative">
            <Server className="w-4 h-4 text-cyan-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              id="core-server-url"
              type="url"
              required
              value={serverUrl}
              onChange={(e) => setServerUrl(e.target.value)}
              placeholder="https://your-core-server-url"
              className="w-full pl-9 pr-3.5 py-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] text-xs focus:outline-none focus:border-cyan-400"
            />
          </div>
        </div>

        <div className="flex gap-2">
          <button
            type="submit"
            disabled={connState === 'checking'}
            className="inline-flex items-center justify-center gap-1.5 px-5 py-2 rounded-xl bg-gradient-to-r from-cyan-400 to-sky-500 text-slate-950 text-xs font-bold cursor-pointer disabled:opacity-60"
          >
            <MonitorPlay className="w-3.5 h-3.5" />
            {connState === 'checking' ? 'Connecting...' : 'Launch Studio'}
          </button>
          {activePortalUrl && (
            <button
              type="button"
              onClick={handleDisconnect}
              className="px-3.5 py-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] text-xs font-semibold cursor-pointer hover:border-rose-400"
            >
              Reset
            </button>
          )}
        </div>
      </form>

      {connMessage && (
        <div
          role="status"
          className={`p-3 rounded-xl border text-xs flex items-start gap-2 ${
            connState === 'error'
              ? 'border-rose-500/30 bg-rose-500/10 text-rose-500'
              : 'border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
          }`}
        >
          {connState === 'error' ? (
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          ) : (
            <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
          )}
          <span>{connMessage}</span>
        </div>
      )}

      {/* Embedded Exact Studio Portal Frame */}
      {activePortalUrl ? (
        <div className="rounded-2xl border border-cyan-400/30 overflow-hidden bg-slate-950">
          <div className="px-4 py-2 bg-slate-900 border-b border-white/10 flex items-center justify-between text-[11px] text-slate-400">
            <span className="font-mono truncate">{activePortalUrl}</span>
            <span>Embedded Core Server View</span>
          </div>
          <iframe
            title="Smart Biodata Studio Live Portal"
            src={activePortalUrl}
            className={`w-full border-0 bg-white ${isExpanded ? 'h-[82vh]' : 'h-[620px]'}`}
            sandbox="allow-same-origin allow-scripts allow-forms allow-downloads allow-popups"
          />
        </div>
      ) : (
        <div className="p-8 rounded-2xl border border-dashed border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-center space-y-2">
          <p className="text-sm font-semibold">Core Server URL Required to Launch Live Studio</p>
          <p className="text-xs text-[var(--text-muted)] max-w-lg mx-auto">
            Start your Core Server (<code>02_JSM_Biodata_Creator_Studio</code>) on your Phone/PC/Colab, paste its
            HTTPS URL above, and click <strong>Launch Studio</strong> to run the exact Biodata Studio UI right here.
          </p>
        </div>
      )}

      <p className="text-[11px] text-[var(--text-muted)] flex items-start gap-1.5">
        <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
        <span>Zero private hostnames or credentials are stored in this website’s public source code.</span>
      </p>
    </section>
  );
}
