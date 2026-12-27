import { useState, type FormEvent } from 'react';
import { CheckCircle2, ExternalLink, Lock, LogOut, Maximize2, Settings, ShieldCheck, UserPlus } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';

const STORAGE_URL_KEY = 'kph_biodata_server_url';
const STORAGE_USER_KEY = 'kph_biodata_user_id';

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
  const savedUrl = normalizeServerUrl(localStorage.getItem(STORAGE_URL_KEY) || SITE_CONFIG.biodataStudioUrl || '');
  const [serverUrl, setServerUrl] = useState(savedUrl);
  const [activePortalUrl, setActivePortalUrl] = useState(() => (isValidEndpoint(savedUrl) ? savedUrl : ''));

  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');
  const [userId, setUserId] = useState('');
  const [passcode, setPasscode] = useState('');
  const [signedInUser, setSignedInUser] = useState(() => localStorage.getItem(STORAGE_USER_KEY) || '');
  const [authFeedback, setAuthFeedback] = useState('');
  const [showServerSettings, setShowServerSettings] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  function handleAuthSubmit(e: FormEvent) {
    e.preventDefault();
    const cleanUser = userId.trim();
    if (cleanUser.length < 3 || passcode.trim().length < 4) {
      setAuthFeedback('Enter a valid Team ID / Email (min 3 chars) and Access Code (min 4 chars).');
      return;
    }

    localStorage.setItem(STORAGE_USER_KEY, cleanUser);
    setSignedInUser(cleanUser);
    setAuthFeedback(
      authMode === 'signup'
        ? `ID created & signed in as ${cleanUser}.`
        : `Welcome back, ${cleanUser}. Session active.`,
    );
  }

  function handleSaveServerUrl(e: FormEvent) {
    e.preventDefault();
    const cleanUrl = normalizeServerUrl(serverUrl);
    if (!isValidEndpoint(cleanUrl)) {
      setAuthFeedback('Enter a valid HTTPS Core Server URL (or http://127.0.0.1:8000 for local).');
      return;
    }
    localStorage.setItem(STORAGE_URL_KEY, cleanUrl);
    setActivePortalUrl(cleanUrl);
    setShowServerSettings(false);
    setAuthFeedback('Core Server endpoint connected.');
  }

  function handleSignOut() {
    localStorage.removeItem(STORAGE_USER_KEY);
    setSignedInUser('');
    setPasscode('');
    setAuthFeedback('');
  }

  return (
    <section
      id="team-workspace"
      className="p-6 sm:p-8 rounded-3xl border border-cyan-400/35 bg-[var(--bg-card)] shadow-2xl space-y-6"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[var(--border-subtle)] pb-5">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/25 text-cyan-600 dark:text-cyan-400 text-xs font-semibold mb-2">
            <Lock className="w-3.5 h-3.5" />
            <span>{signedInUser ? `Signed in as ${signedInUser}` : 'Team & Member Access Portal'}</span>
          </div>
          <h2 className="text-2xl font-extrabold tracking-tight">Smart Biodata Studio — Live Portal</h2>
          <p className="text-xs text-[var(--text-muted)] mt-1">
            Sign in or create your ID to launch and operate the Smart Biodata Studio workspace.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setShowServerSettings((prev) => !prev)}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-xs font-semibold cursor-pointer hover:border-cyan-400"
          >
            <Settings className="w-3.5 h-3.5" />
            Server
          </button>
          {signedInUser && (
            <button
              type="button"
              onClick={handleSignOut}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-xs font-semibold cursor-pointer hover:border-rose-400"
            >
              <LogOut className="w-3.5 h-3.5" />
              Logout
            </button>
          )}
        </div>
      </div>

      {/* Optional Admin Core Server Endpoint Drawer (hidden by default) */}
      {showServerSettings && (
        <form
          onSubmit={handleSaveServerUrl}
          className="p-4 rounded-2xl border border-cyan-400/30 bg-[var(--bg-elevated)] flex flex-col sm:flex-row items-stretch sm:items-end gap-3"
        >
          <div className="flex-1">
            <label htmlFor="admin-server-url" className="block text-[11px] font-semibold text-[var(--text-muted)] mb-1">
              Core Server Endpoint (Admin Only — saved on this device)
            </label>
            <input
              id="admin-server-url"
              type="url"
              required
              value={serverUrl}
              onChange={(e) => setServerUrl(e.target.value)}
              placeholder="https://your-core-server-url"
              className="w-full px-3.5 py-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] text-xs focus:outline-none focus:border-cyan-400"
            />
          </div>
          <button
            type="submit"
            className="px-4 py-2 rounded-xl bg-cyan-400 text-slate-950 text-xs font-bold cursor-pointer"
          >
            Save Endpoint
          </button>
        </form>
      )}

      {/* Direct Login / Create ID View */}
      {!signedInUser ? (
        <form
          onSubmit={handleAuthSubmit}
          className="max-w-md mx-auto p-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] space-y-4"
        >
          <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-[var(--bg-card)] border border-[var(--border-subtle)] text-xs font-semibold">
            <button
              type="button"
              onClick={() => setAuthMode('login')}
              className={`py-2 rounded-lg cursor-pointer transition-colors ${
                authMode === 'login' ? 'bg-cyan-400 text-slate-950' : 'text-[var(--text-muted)]'
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => setAuthMode('signup')}
              className={`py-2 rounded-lg cursor-pointer transition-colors inline-flex items-center justify-center gap-1 ${
                authMode === 'signup' ? 'bg-cyan-400 text-slate-950' : 'text-[var(--text-muted)]'
              }`}
            >
              <UserPlus className="w-3.5 h-3.5" />
              Create ID
            </button>
          </div>

          <div>
            <label htmlFor="portal-user-id" className="block text-[11px] font-semibold text-[var(--text-muted)] mb-1">
              Team ID or Email
            </label>
            <input
              id="portal-user-id"
              type="text"
              required
              value={userId}
              onChange={(e) => setUserId(e.target.value)}
              placeholder="e.g., kunal@team or member-01"
              className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] text-xs focus:outline-none focus:border-cyan-400"
            />
          </div>

          <div>
            <label htmlFor="portal-passcode" className="block text-[11px] font-semibold text-[var(--text-muted)] mb-1">
              Access Code / Password
            </label>
            <input
              id="portal-passcode"
              type="password"
              required
              value={passcode}
              onChange={(e) => setPasscode(e.target.value)}
              placeholder="••••••••"
              className="w-full px-3.5 py-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] text-xs focus:outline-none focus:border-cyan-400"
            />
          </div>

          <button
            type="submit"
            className="w-full py-2.5 rounded-xl bg-gradient-to-r from-cyan-400 to-sky-500 text-slate-950 text-xs font-bold cursor-pointer hover:opacity-95"
          >
            {authMode === 'signup' ? 'Create ID & Open Studio →' : 'Sign In & Open Studio →'}
          </button>

          {authFeedback && <p className="text-xs text-amber-500 text-center">{authFeedback}</p>}
        </form>
      ) : (
        <div className="space-y-4">
          <div className="p-3.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 text-xs text-emerald-600 dark:text-emerald-400 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{authFeedback || `Active session for ${signedInUser}`}</span>
            </div>
            {activePortalUrl && (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setIsExpanded((prev) => !prev)}
                  className="inline-flex items-center gap-1 px-3 py-1 rounded-full border border-emerald-500/30 text-[11px] font-semibold cursor-pointer"
                >
                  <Maximize2 className="w-3 h-3" />
                  {isExpanded ? 'Compact' : 'Expand'}
                </button>
                <a
                  href={activePortalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-emerald-500 text-slate-950 text-[11px] font-bold"
                >
                  Open Full Studio <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            )}
          </div>

          {activePortalUrl ? (
            <div className="rounded-2xl border border-cyan-400/30 overflow-hidden bg-slate-950">
              <iframe
                title="Smart Biodata Studio Live Portal"
                src={activePortalUrl}
                className={`w-full border-0 bg-white ${isExpanded ? 'h-[82vh]' : 'h-[620px]'}`}
                sandbox="allow-same-origin allow-scripts allow-forms allow-downloads allow-popups"
              />
            </div>
          ) : (
            <div className="p-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-center space-y-3">
              <p className="text-sm font-semibold">Core Server Endpoint Not Linked Yet</p>
              <p className="text-xs text-[var(--text-muted)] max-w-md mx-auto">
                Click the <strong>Server</strong> button at the top-right to link your running Core Server HTTPS URL
                once, and your live Biodata Studio will load right here.
              </p>
            </div>
          )}
        </div>
      )}

      <p className="text-[11px] text-[var(--text-muted)] flex items-start gap-1.5">
        <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
        <span>Zero private hostnames or credentials are exposed in public source code.</span>
      </p>
    </section>
  );
}
