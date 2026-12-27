import { useEffect, useState, type FormEvent } from 'react';
import {
  Activity,
  CheckCircle2,
  ExternalLink,
  Globe,
  Lock,
  LogOut,
  Maximize2,
  RefreshCw,
  Server,
  Settings,
  ShieldCheck,
  UserPlus,
} from 'lucide-react';
import { SITE_CONFIG } from '../config/site';

const STORAGE_USER_KEY = 'kph_biodata_user_id';
const STORAGE_TOKEN_KEY = 'kph_biodata_auth_token';

interface PortalPreset {
  title: string;
  label: string;
  description: string;
  presetUrl: string;
  presetLabel: string;
  defaultEnvUrl?: string;
}

const CORE_BASE_URL = (SITE_CONFIG.biodataStudioUrl || '').replace(/\/+$/, '');
const BACKUP_CORE_URL = (SITE_CONFIG.biodataBackupUrl || '').replace(/\/+$/, '');

function buildTargetUrl(baseUrl: string, slug: string): string {
  if (!baseUrl) return '';
  if (slug === 'biodata-creation') return baseUrl;
  if (slug === 'biodata-collector') return `${baseUrl}/c/collector/`;
  return `${baseUrl}/core-server/`;
}

async function checkServerReachable(urlToCheck: string): Promise<{ ok: boolean; detail: string }> {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), 3500);
  try {
    const res = await fetch(`${urlToCheck}/health`, { method: 'GET', signal: controller.signal });
    if (res.ok) {
      const data = (await res.json().catch(() => null)) as { app?: string; status?: string } | null;
      return {
        ok: true,
        detail: data?.app ? `${data.app} (${data.status || 'healthy'})` : 'Server online',
      };
    }
    return { ok: false, detail: `HTTP ${res.status}` };
  } catch {
    try {
      const noCorsCtrl = new AbortController();
      const noCorsTimer = window.setTimeout(() => noCorsCtrl.abort(), 3500);
      await fetch(`${urlToCheck}/health`, { method: 'GET', mode: 'no-cors', signal: noCorsCtrl.signal });
      window.clearTimeout(noCorsTimer);
      return { ok: true, detail: 'Server reachable' };
    } catch {
      return { ok: false, detail: 'Server unreachable' };
    }
  } finally {
    window.clearTimeout(timer);
  }
}

const PORTAL_PRESETS: Record<string, PortalPreset> = {
  'biodata-creation': {
    title: 'Smart Biodata Studio — Live Portal',
    label: 'Biodata Studio',
    description: 'Main Creator Workspace',
    presetUrl: CORE_BASE_URL || 'http://127.0.0.1:8000',
    presetLabel: CORE_BASE_URL ? 'Use Core Server' : 'Use Localhost (:8000)',
    defaultEnvUrl: CORE_BASE_URL,
  },
  'biodata-collector': {
    title: 'Smart Biodata Collector — Live Portal',
    label: 'Bio Collector',
    description: 'Intake & Sync Dashboard',
    presetUrl: CORE_BASE_URL ? `${CORE_BASE_URL}/c/collector/` : 'http://127.0.0.1:4000',
    presetLabel: CORE_BASE_URL ? 'Use Core Server (/c/collector/)' : 'Use Collector (:4000)',
    defaultEnvUrl: CORE_BASE_URL ? `${CORE_BASE_URL}/c/collector/` : '',
  },
  'multi-bot': {
    title: 'Multi-Bot Core Server — Live Portal',
    label: 'Core Server Hub',
    description: 'Orchestrator & Failover Control',
    presetUrl: CORE_BASE_URL ? `${CORE_BASE_URL}/core-server/` : 'http://127.0.0.1:8000/core-server/',
    presetLabel: CORE_BASE_URL ? 'Use Core Server (/core-server/)' : 'Use Core Hub (:8000)',
    defaultEnvUrl: CORE_BASE_URL ? `${CORE_BASE_URL}/core-server/` : '',
  },
  'ai-trading': {
    title: 'AI Trading Platform — Live Portal',
    label: 'AI Trading Bot',
    description: 'NIFTY / BANKNIFTY Research & Execution',
    presetUrl: CORE_BASE_URL ? `${CORE_BASE_URL}/core-server/` : '',
    presetLabel: CORE_BASE_URL ? 'Open via Core Server Hub' : 'Link Trading Server URL',
    defaultEnvUrl: CORE_BASE_URL ? `${CORE_BASE_URL}/core-server/` : '',
  },
  jarvis: {
    title: 'JARVIS AI Assistant — Live Portal',
    label: 'JARVIS Assistant',
    description: 'Personal AI & Task Orchestrator',
    presetUrl: CORE_BASE_URL ? `${CORE_BASE_URL}/core-server/` : '',
    presetLabel: CORE_BASE_URL ? 'Open via Core Server Hub' : 'Link JARVIS Server URL',
    defaultEnvUrl: CORE_BASE_URL ? `${CORE_BASE_URL}/core-server/` : '',
  },
  'jsm-hr': {
    title: 'WhatsApp HR Recruitment Bot — Live Portal',
    label: 'WhatsApp HR Bot',
    description: 'Candidate Intake & Screening Console',
    presetUrl: CORE_BASE_URL ? `${CORE_BASE_URL}/core-server/` : '',
    presetLabel: CORE_BASE_URL ? 'Open via Core Server Hub' : 'Link HR Bot URL',
    defaultEnvUrl: CORE_BASE_URL ? `${CORE_BASE_URL}/core-server/` : '',
  },
  automation: {
    title: 'Business Automation Systems — Live Portal',
    label: 'Automation Console',
    description: 'Drive, Sheets & Ops Runners',
    presetUrl: CORE_BASE_URL ? `${CORE_BASE_URL}/core-server/` : '',
    presetLabel: CORE_BASE_URL ? 'Open via Core Server Hub' : 'Link Automation URL',
    defaultEnvUrl: CORE_BASE_URL ? `${CORE_BASE_URL}/core-server/` : '',
  },
  'matrimonial-team-tracker': {
    title: 'Matrimonial Team Tracker — Live Portal',
    label: 'Team Tracker',
    description: 'Follow-ups & Task Assignment',
    presetUrl: CORE_BASE_URL ? `${CORE_BASE_URL}/core-server/` : '',
    presetLabel: CORE_BASE_URL ? 'Open via Core Server Hub' : 'Link Tracker URL',
    defaultEnvUrl: CORE_BASE_URL ? `${CORE_BASE_URL}/core-server/` : '',
  },
  'auto-sheet-tracker': {
    title: 'Auto Sheet Tracker Bot — Live Portal',
    label: 'Sheet Tracker Bot',
    description: 'Real-Time Google Sheets Sync',
    presetUrl: CORE_BASE_URL ? `${CORE_BASE_URL}/core-server/` : '',
    presetLabel: CORE_BASE_URL ? 'Open via Core Server Hub' : 'Link Sheet Bot URL',
    defaultEnvUrl: CORE_BASE_URL ? `${CORE_BASE_URL}/core-server/` : '',
  },
  'n8n-local': {
    title: 'n8n Local Workflows — Live Portal',
    label: 'n8n Local',
    description: 'Self-Hosted Workflow Editor',
    presetUrl: CORE_BASE_URL ? `${CORE_BASE_URL}/core-server/` : '',
    presetLabel: CORE_BASE_URL ? 'Open via Core Server Hub' : 'Link n8n URL',
    defaultEnvUrl: CORE_BASE_URL ? `${CORE_BASE_URL}/core-server/` : '',
  },
  'local-ai-pc': {
    title: 'Local AI (Low-End PC) — Live Portal',
    label: 'Local AI Runtime',
    description: 'Quantized LLM Inference UI',
    presetUrl: CORE_BASE_URL ? `${CORE_BASE_URL}/core-server/` : '',
    presetLabel: CORE_BASE_URL ? 'Open via Core Server Hub' : 'Link Local AI URL',
    defaultEnvUrl: CORE_BASE_URL ? `${CORE_BASE_URL}/core-server/` : '',
  },
};

function normalizeServerUrl(raw: string): string {
  const trimmed = raw.trim().replace(/\/+$/, '');
  if (!trimmed) return '';
  if (!/^https?:\/\//i.test(trimmed)) {
    return `http://${trimmed}`;
  }
  return trimmed;
}

function isValidEndpoint(url: string): boolean {
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

export interface ProjectPortalWorkspaceProps {
  projectSlug?: string;
  projectName?: string;
}

export function ProjectPortalWorkspace({
  projectSlug = 'biodata-creation',
  projectName = 'Smart Biodata Studio',
}: ProjectPortalWorkspaceProps) {
  const preset: PortalPreset = PORTAL_PRESETS[projectSlug] || {
    title: `${projectName} — Live Portal`,
    label: projectName,
    description: 'Dedicated Project Workspace',
    presetUrl: 'http://127.0.0.1:8000',
    presetLabel: 'Use Localhost (:8000)',
  };

  const storageUrlKey = `kph_portal_url_${projectSlug}`;
  const storageBaseKey = `kph_active_core_base_${projectSlug}`;
  if (typeof window !== 'undefined' && CORE_BASE_URL) {
    const prevBase = localStorage.getItem(storageBaseKey) || '';
    if (prevBase !== CORE_BASE_URL) {
      localStorage.removeItem(storageUrlKey);
      if (projectSlug === 'biodata-creation') localStorage.removeItem('kph_biodata_server_url');
      localStorage.setItem(storageBaseKey, CORE_BASE_URL);
    }
  }

  const legacyUrl =
    projectSlug === 'biodata-creation' && typeof window !== 'undefined'
      ? localStorage.getItem('kph_biodata_server_url') || ''
      : '';

  const rawSavedUrl =
    typeof window !== 'undefined' ? localStorage.getItem(storageUrlKey) || legacyUrl || '' : '';
  const isStaleLocalhost = /^https?:\/\/(127\.0\.0\.1|localhost)(:\d+)?(\/|$)/i.test(rawSavedUrl.trim());
  const effectiveSavedUrl = CORE_BASE_URL && isStaleLocalhost ? '' : rawSavedUrl;

  const initialUrl = normalizeServerUrl(effectiveSavedUrl || preset.defaultEnvUrl || '');

  const [serverUrl, setServerUrl] = useState(initialUrl);
  const [activePortalUrl, setActivePortalUrl] = useState(() => (isValidEndpoint(initialUrl) ? initialUrl : ''));

  const [serverStatus, setServerStatus] = useState<'idle' | 'checking' | 'online' | 'offline'>('idle');
  const [serverDetail, setServerDetail] = useState('');

  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');
  const [userId, setUserId] = useState('');
  const [passcode, setPasscode] = useState('');
  const [signedInUser, setSignedInUser] = useState(() =>
    typeof window !== 'undefined' ? localStorage.getItem(STORAGE_USER_KEY) || '' : '',
  );
  const [authFeedback, setAuthFeedback] = useState('');
  const [isSubmittingAuth, setIsSubmittingAuth] = useState(false);

  const [showServerSettings, setShowServerSettings] = useState(false);
  const [showEmbed, setShowEmbed] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [iframeKey, setIframeKey] = useState(0);

  async function probeServer(urlToCheck: string) {
    if (!isValidEndpoint(urlToCheck)) {
      setServerStatus('idle');
      setServerDetail('');
      return;
    }
    setServerStatus('checking');

    // If using configured Core Server pair, probe Primary (Phone) first and auto-failover to Backup (Desktop)
    const isManagedPair =
      CORE_BASE_URL &&
      (urlToCheck === buildTargetUrl(CORE_BASE_URL, projectSlug) ||
        (BACKUP_CORE_URL && urlToCheck === buildTargetUrl(BACKUP_CORE_URL, projectSlug)));

    if (isManagedPair) {
      const primaryCheck = await checkServerReachable(CORE_BASE_URL);
      if (primaryCheck.ok) {
        const primaryUrl = buildTargetUrl(CORE_BASE_URL, projectSlug);
        setActivePortalUrl(primaryUrl);
        setServerUrl(primaryUrl);
        setServerStatus('online');
        setServerDetail(`Phone Core Server Online — ${primaryCheck.detail}`);
        return;
      }

      if (BACKUP_CORE_URL) {
        const backupCheck = await checkServerReachable(BACKUP_CORE_URL);
        if (backupCheck.ok) {
          const backupUrl = buildTargetUrl(BACKUP_CORE_URL, projectSlug);
          setActivePortalUrl(backupUrl);
          setServerUrl(backupUrl);
          setServerStatus('online');
          setServerDetail(`Phone offline → Auto-connected to Desktop Server`);
          return;
        }
      }

      setServerStatus('offline');
      setServerDetail('Phone & Desktop servers unreachable — verify Tailscale is connected.');
      return;
    }

    const singleCheck = await checkServerReachable(urlToCheck);
    if (singleCheck.ok) {
      setServerStatus('online');
      setServerDetail(singleCheck.detail);
    } else {
      setServerStatus('offline');
      setServerDetail('Server unreachable — start this project server or check Tailscale.');
    }
  }

  useEffect(() => {
    if (!activePortalUrl || !isValidEndpoint(activePortalUrl)) return;
    let cancelled = false;
    (async () => {
      const isManagedPair =
        CORE_BASE_URL &&
        (activePortalUrl === buildTargetUrl(CORE_BASE_URL, projectSlug) ||
          (BACKUP_CORE_URL && activePortalUrl === buildTargetUrl(BACKUP_CORE_URL, projectSlug)));

      if (isManagedPair) {
        const primaryCheck = await checkServerReachable(CORE_BASE_URL);
        if (cancelled) return;
        if (primaryCheck.ok) {
          const primaryUrl = buildTargetUrl(CORE_BASE_URL, projectSlug);
          setActivePortalUrl(primaryUrl);
          setServerUrl(primaryUrl);
          setServerStatus('online');
          setServerDetail(`Phone Core Server Online — ${primaryCheck.detail}`);
          return;
        }

        if (BACKUP_CORE_URL) {
          const backupCheck = await checkServerReachable(BACKUP_CORE_URL);
          if (cancelled) return;
          if (backupCheck.ok) {
            const backupUrl = buildTargetUrl(BACKUP_CORE_URL, projectSlug);
            setActivePortalUrl(backupUrl);
            setServerUrl(backupUrl);
            setServerStatus('online');
            setServerDetail('Phone offline → Auto-connected to Desktop Server');
            return;
          }
        }

        setServerStatus('offline');
        setServerDetail('Phone & Desktop servers unreachable — verify Tailscale is connected.');
        return;
      }

      const singleCheck = await checkServerReachable(activePortalUrl);
      if (cancelled) return;
      if (singleCheck.ok) {
        setServerStatus('online');
        setServerDetail(singleCheck.detail);
      } else {
        setServerStatus('offline');
        setServerDetail('Server unreachable — start this project server or check Tailscale.');
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [activePortalUrl, projectSlug]);

  async function handleAuthSubmit(e: FormEvent) {
    e.preventDefault();
    const cleanUser = userId.trim();
    const cleanPass = passcode.trim();
    if (cleanUser.length < 3 || cleanPass.length < 4) {
      setAuthFeedback('Enter a valid Team ID / Username (min 3 chars) and Access Code (min 4 chars).');
      return;
    }

    setIsSubmittingAuth(true);
    setAuthFeedback('');

    if (activePortalUrl) {
      const endpoint = authMode === 'signup' ? '/api/auth/register' : '/api/auth/login';
      try {
        const res = await fetch(`${activePortalUrl}${endpoint}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ username: cleanUser, password: cleanPass }),
        });
        const data = (await res.json().catch(() => ({}))) as {
          access_token?: string;
          token?: string;
          detail?: string;
          message?: string;
        };

        if (res.ok) {
          const token = data.access_token || data.token || '';
          if (token) localStorage.setItem(STORAGE_TOKEN_KEY, token);
          localStorage.setItem(STORAGE_USER_KEY, cleanUser);
          setSignedInUser(cleanUser);
          setAuthFeedback(
            authMode === 'signup'
              ? `Account registered & signed in as ${cleanUser}.`
              : `Authenticated as ${cleanUser}.`,
          );
          setIsSubmittingAuth(false);
          return;
        }

        if (res.status === 401 || res.status === 403) {
          setAuthFeedback(data.detail || data.message || 'Invalid credentials.');
          setIsSubmittingAuth(false);
          return;
        }
      } catch {
        // Fallback to local portal session when CORS blocks browser fetch
      }
    }

    localStorage.setItem(STORAGE_USER_KEY, cleanUser);
    setSignedInUser(cleanUser);
    setAuthFeedback(
      authMode === 'signup'
        ? `Portal session created for ${cleanUser}.`
        : `Portal session active for ${cleanUser}.`,
    );
    setIsSubmittingAuth(false);
  }

  function applyEndpoint(rawUrl: string) {
    const cleanUrl = normalizeServerUrl(rawUrl);
    if (!isValidEndpoint(cleanUrl)) {
      setAuthFeedback('Enter a valid Server URL (e.g. 127.0.0.1:8000).');
      return;
    }
    localStorage.setItem(storageUrlKey, cleanUrl);
    if (projectSlug === 'biodata-creation') {
      localStorage.setItem('kph_biodata_server_url', cleanUrl);
    }
    setServerUrl(cleanUrl);
    setActivePortalUrl(cleanUrl);
    setShowServerSettings(false);
    setAuthFeedback(`${preset.label} endpoint linked.`);
    setIframeKey((k) => k + 1);
  }

  function handleSaveServerUrl(e: FormEvent) {
    e.preventDefault();
    applyEndpoint(serverUrl);
  }

  function handleSignOut() {
    localStorage.removeItem(STORAGE_USER_KEY);
    localStorage.removeItem(STORAGE_TOKEN_KEY);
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
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/25 text-cyan-600 dark:text-cyan-400 text-xs font-semibold">
              <Lock className="w-3.5 h-3.5" />
              <span>{signedInUser ? `Signed in as ${signedInUser}` : 'Team & Member Access Portal'}</span>
            </span>

            {activePortalUrl && (
              <span
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-semibold ${
                  serverStatus === 'online'
                    ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                    : serverStatus === 'checking'
                      ? 'border-sky-500/30 bg-sky-500/10 text-sky-500'
                      : 'border-amber-500/30 bg-amber-500/10 text-amber-500'
                }`}
              >
                <Activity className="w-3.5 h-3.5" />
                {serverStatus === 'online'
                  ? 'Server Online'
                  : serverStatus === 'checking'
                    ? 'Checking Server...'
                    : 'Server Offline / Unreachable'}
              </span>
            )}
          </div>

          <h2 className="text-2xl font-extrabold tracking-tight">{preset.title}</h2>
          <p className="text-xs text-[var(--text-muted)] mt-1">
            {serverDetail || `Sign in or link your server endpoint to launch ${preset.label}.`}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {activePortalUrl && (
            <button
              type="button"
              onClick={() => void probeServer(activePortalUrl)}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-xs font-semibold cursor-pointer hover:border-cyan-400"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${serverStatus === 'checking' ? 'animate-spin' : ''}`} />
              Ping
            </button>
          )}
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

      {/* Per-Project Server Endpoint Configuration Drawer */}
      {showServerSettings && (
        <form
          onSubmit={handleSaveServerUrl}
          className="p-4 rounded-2xl border border-cyan-400/30 bg-[var(--bg-elevated)] space-y-3"
        >
          <div className="flex flex-col sm:flex-row items-stretch sm:items-end gap-3">
            <div className="flex-1">
              <label htmlFor="admin-server-url" className="block text-[11px] font-semibold text-[var(--text-muted)] mb-1">
                {preset.label} Endpoint (saved only for this project in your browser)
              </label>
              <input
                id="admin-server-url"
                type="text"
                required
                value={serverUrl}
                onChange={(e) => setServerUrl(e.target.value)}
                placeholder={preset.presetUrl.replace(/^https?:\/\//i, '')}
                className="w-full px-3.5 py-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] text-xs focus:outline-none focus:border-cyan-400"
              />
            </div>
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-cyan-400 text-slate-950 text-xs font-bold cursor-pointer"
            >
              Save Endpoint
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-[11px] text-[var(--text-muted)]">
            {preset.presetUrl && (
              <>
                <span>Quick preset:</span>
                <button
                  type="button"
                  onClick={() => applyEndpoint(preset.presetUrl)}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] hover:border-cyan-400 text-xs font-semibold cursor-pointer"
                >
                  <Server className="w-3 h-3 text-cyan-400" />
                  {preset.presetLabel}
                </button>
              </>
            )}
            {CORE_BASE_URL && (
              <button
                type="button"
                onClick={() => {
                  localStorage.removeItem(storageUrlKey);
                  if (projectSlug === 'biodata-creation') localStorage.removeItem('kph_biodata_server_url');
                  applyEndpoint(preset.defaultEnvUrl || CORE_BASE_URL);
                }}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-cyan-400/40 bg-cyan-500/10 text-cyan-400 text-xs font-semibold cursor-pointer"
              >
                Reset to Default Core Server
              </button>
            )}
          </div>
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
              Team ID or Username
            </label>
            <input
              id="portal-user-id"
              type="text"
              required
              value={userId}
              onChange={(e) => setUserId(e.target.value)}
              placeholder="e.g., kunal@team or Kunalsingh"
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
            disabled={isSubmittingAuth}
            className="w-full py-2.5 rounded-xl bg-gradient-to-r from-cyan-400 to-sky-500 text-slate-950 text-xs font-bold cursor-pointer hover:opacity-95 disabled:opacity-60"
          >
            {isSubmittingAuth
              ? 'Connecting...'
              : authMode === 'signup'
                ? `Create ID & Open ${preset.label} →`
                : `Sign In & Open ${preset.label} →`}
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
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowEmbed((prev) => !prev)}
                  className="inline-flex items-center gap-1 px-3 py-1 rounded-full border border-emerald-500/30 text-[11px] font-semibold cursor-pointer"
                >
                  {showEmbed ? 'Hide Embed' : 'Embed View'}
                </button>
                {showEmbed && (
                  <>
                    <button
                      type="button"
                      onClick={() => setIframeKey((k) => k + 1)}
                      className="inline-flex items-center gap-1 px-3 py-1 rounded-full border border-emerald-500/30 text-[11px] font-semibold cursor-pointer"
                    >
                      <RefreshCw className="w-3 h-3" />
                      Reload
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsExpanded((prev) => !prev)}
                      className="inline-flex items-center gap-1 px-3 py-1 rounded-full border border-emerald-500/30 text-[11px] font-semibold cursor-pointer"
                    >
                      <Maximize2 className="w-3 h-3" />
                      {isExpanded ? 'Compact' : 'Expand'}
                    </button>
                  </>
                )}
                <a
                  href={activePortalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-emerald-500 text-slate-950 text-[11px] font-bold"
                >
                  Open {preset.label} <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            )}
          </div>

          {activePortalUrl ? (
            <>
              {showEmbed ? (
                <>
                  <div className="rounded-2xl border border-cyan-400/30 overflow-hidden bg-slate-950">
                    <iframe
                      key={iframeKey}
                      title={preset.title}
                      src={activePortalUrl}
                      className={`w-full border-0 bg-white ${isExpanded ? 'h-[82vh]' : 'h-[620px]'}`}
                      sandbox="allow-same-origin allow-scripts allow-forms allow-downloads allow-popups"
                    />
                  </div>
                  <p className="text-[11px] text-[var(--text-muted)]">
                    Note: If the server sends <code>X-Frame-Options: SAMEORIGIN</code>, browsers block iframe embedding
                    across different ports/domains. Use <strong>Open {preset.label} ↗</strong> for direct full-screen
                    access.
                  </p>
                </>
              ) : (
                <div className="p-6 sm:p-8 rounded-2xl border border-cyan-400/25 bg-[var(--bg-elevated)] text-center space-y-4">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/25 text-cyan-500 dark:text-cyan-400 text-xs font-semibold">
                    <Globe className="w-3.5 h-3.5" />
                    <span>Ready to Launch: {preset.label}</span>
                  </div>
                  <h3 className="text-lg font-bold">{preset.description}</h3>
                  <p className="text-xs text-[var(--text-muted)] max-w-lg mx-auto leading-relaxed">
                    Connected to{' '}
                    <code className="px-1.5 py-0.5 rounded bg-[var(--bg-card)]">
                      {activePortalUrl.replace(/^https?:\/\//i, '')}
                    </code>
                    . Click below to open {preset.label} in a dedicated tab with full login &amp; cookie support.
                  </p>
                  <div className="flex flex-wrap justify-center gap-3 pt-1">
                    <a
                      href={activePortalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-cyan-400 to-sky-500 text-slate-950 text-xs font-bold shadow-lg shadow-cyan-500/20 hover:opacity-95"
                    >
                      Launch {preset.label}
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                    <button
                      type="button"
                      onClick={() => setShowEmbed(true)}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] text-xs font-semibold cursor-pointer hover:border-cyan-400"
                    >
                      Try Embedded View
                    </button>
                  </div>
                </div>
              )}
            </>
          ) : (
            <div className="p-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-center space-y-4">
              <p className="text-sm font-semibold">{preset.label} Endpoint Not Linked Yet</p>
              <p className="text-xs text-[var(--text-muted)] max-w-md mx-auto">
                Click <strong>{preset.presetLabel}</strong> below if {preset.label} is running locally, or click{' '}
                <strong>Server</strong> at the top-right to paste its custom URL.
              </p>
              <div className="flex flex-wrap justify-center gap-2">
                {preset.presetUrl && (
                  <button
                    type="button"
                    onClick={() => applyEndpoint(preset.presetUrl)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-cyan-400 text-slate-950 text-xs font-bold cursor-pointer"
                  >
                    <Server className="w-3.5 h-3.5" />
                    {preset.presetLabel}
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setShowServerSettings(true)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] text-xs font-semibold cursor-pointer"
                >
                  Enter Custom Server URL
                </button>
              </div>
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

export function BiodataTeamWorkspace() {
  return <ProjectPortalWorkspace projectSlug="biodata-creation" projectName="Smart Biodata Studio" />;
}
