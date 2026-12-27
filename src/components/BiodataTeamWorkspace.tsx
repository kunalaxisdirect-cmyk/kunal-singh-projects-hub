import { useState, type FormEvent } from 'react';
import { AlertCircle, CheckCircle2, Lock, Play, Server, ShieldCheck } from 'lucide-react';

const SESSION_URL_KEY = 'kph_biodata_server_url';
const SESSION_TOKEN_KEY = 'kph_biodata_team_token';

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
  const [serverUrl, setServerUrl] = useState(() => sessionStorage.getItem(SESSION_URL_KEY) || '');
  const [teamToken, setTeamToken] = useState(() => sessionStorage.getItem(SESSION_TOKEN_KEY) || '');
  const [connState, setConnState] = useState<'idle' | 'checking' | 'connected' | 'error'>('idle');
  const [connMessage, setConnMessage] = useState('');

  const [candidateName, setCandidateName] = useState('');
  const [templateStyle, setTemplateStyle] = useState('Royal Classic (Gold/Cream)');
  const [details, setDetails] = useState('');
  const [enhancePhoto, setEnhancePhoto] = useState(true);
  const [jobState, setJobState] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [jobMessage, setJobMessage] = useState('');

  async function handleConnect(e: FormEvent) {
    e.preventDefault();
    const cleanUrl = normalizeServerUrl(serverUrl);
    if (!isValidEndpoint(cleanUrl)) {
      setConnState('error');
      setConnMessage('Enter a valid HTTPS endpoint (or localhost for local testing).');
      return;
    }
    if (teamToken.trim().length < 4) {
      setConnState('error');
      setConnMessage('Please enter your Team Access Token (at least 4 characters).');
      return;
    }

    sessionStorage.setItem(SESSION_URL_KEY, cleanUrl);
    sessionStorage.setItem(SESSION_TOKEN_KEY, teamToken.trim());

    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 6000);

    try {
      setConnState('checking');
      setConnMessage('Checking Core Server /health...');
      const res = await fetch(`${cleanUrl}/health`, {
        method: 'GET',
        headers: { Authorization: `Bearer ${teamToken.trim()}` },
        signal: controller.signal,
      });
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }
      setConnState('connected');
      setConnMessage('Connected • Core Server Healthy (200 OK)');
    } catch (err) {
      const reason = err instanceof Error ? err.message : 'Network error';
      setConnState('error');
      setConnMessage(
        `Could not reach ${cleanUrl}/health (${reason}). Ensure your device is on Tailscale / Cloudflare Access and CORS allows this origin.`,
      );
    } finally {
      window.clearTimeout(timer);
    }
  }

  async function handleGenerate(e: FormEvent) {
    e.preventDefault();
    const cleanUrl = normalizeServerUrl(serverUrl);
    if (connState !== 'connected') {
      setJobState('error');
      setJobMessage('Connect and verify your Core Server /health first.');
      return;
    }
    if (candidateName.trim().length < 2 || details.trim().length < 8) {
      setJobState('error');
      setJobMessage('Please enter a valid candidate name and biodata details.');
      return;
    }

    try {
      setJobState('submitting');
      setJobMessage('Sending job to Core Server...');
      const res = await fetch(`${cleanUrl}/api/biodata/generate`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${teamToken.trim()}`,
        },
        body: JSON.stringify({
          candidate_name: candidateName.trim(),
          template: templateStyle,
          details: details.trim(),
          enhance_photo: enhancePhoto,
        }),
      });
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }
      setJobState('success');
      setJobMessage(`Job queued on Core Server for "${candidateName.trim()}" (${templateStyle}).`);
    } catch (err) {
      const reason = err instanceof Error ? err.message : 'Request failed';
      setJobState('error');
      setJobMessage(`Generation request failed (${reason}). Check server logs or endpoint permissions.`);
    }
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
              {connState === 'connected'
                ? 'Connected • Core Server Healthy'
                : 'Protected Team Workspace • Login Required'}
            </span>
          </div>
          <h2 className="text-2xl font-extrabold tracking-tight">Smart Biodata Studio — Team Portal</h2>
          <p className="text-xs text-[var(--text-muted)] mt-1">
            Connect directly to your private Core Server over Tailscale or Cloudflare Access. Credentials stay in
            browser session memory only.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Step 1: Core Server Auth */}
        <form
          onSubmit={handleConnect}
          className="lg:col-span-5 p-5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] space-y-4"
        >
          <div className="flex items-center gap-2 text-sm font-bold">
            <Server className="w-4 h-4 text-cyan-400" />
            <span>1. Core Server Connection</span>
          </div>

          <div>
            <label htmlFor="core-server-url" className="block text-[11px] font-semibold text-[var(--text-muted)] mb-1">
              Core Server Endpoint (HTTPS / Tailscale)
            </label>
            <input
              id="core-server-url"
              type="url"
              required
              value={serverUrl}
              onChange={(e) => setServerUrl(e.target.value)}
              placeholder="https://your-private-core-endpoint"
              className="w-full px-3.5 py-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] text-xs focus:outline-none focus:border-cyan-400"
            />
          </div>

          <div>
            <label htmlFor="team-access-token" className="block text-[11px] font-semibold text-[var(--text-muted)] mb-1">
              Team Access Token
            </label>
            <input
              id="team-access-token"
              type="password"
              required
              value={teamToken}
              onChange={(e) => setTeamToken(e.target.value)}
              placeholder="••••••••••••"
              className="w-full px-3.5 py-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] text-xs focus:outline-none focus:border-cyan-400"
            />
          </div>

          <button
            type="submit"
            disabled={connState === 'checking'}
            className="w-full py-2.5 rounded-xl bg-gradient-to-r from-cyan-400 to-sky-500 text-slate-950 text-xs font-bold cursor-pointer disabled:opacity-60"
          >
            {connState === 'checking' ? 'Checking /health...' : 'Verify /health & Connect'}
          </button>

          {connMessage && (
            <div
              role="status"
              className={`p-3 rounded-xl border text-[11px] flex items-start gap-2 ${
                connState === 'connected'
                  ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                  : connState === 'error'
                    ? 'border-rose-500/30 bg-rose-500/10 text-rose-500'
                    : 'border-cyan-500/30 bg-cyan-500/10 text-cyan-500'
              }`}
            >
              {connState === 'connected' ? (
                <CheckCircle2 className="w-3.5 h-3.5 shrink-0 mt-0.5" />
              ) : (
                <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
              )}
              <span>{connMessage}</span>
            </div>
          )}

          <p className="text-[11px] text-[var(--text-muted)] flex items-start gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
            <span>Zero private hostnames or secrets are stored in this website’s source code.</span>
          </p>
        </form>

        {/* Step 2: Operate Biodata Studio */}
        <form
          onSubmit={handleGenerate}
          className="lg:col-span-7 p-5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] space-y-4"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-sm font-bold">2. Operate Biodata Studio</span>
            <span className="text-[11px] font-mono text-cyan-500 dark:text-cyan-400">POST /api/biodata/generate</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor="cand-name" className="block text-[11px] font-semibold text-[var(--text-muted)] mb-1">
                Candidate Name
              </label>
              <input
                id="cand-name"
                type="text"
                required
                value={candidateName}
                onChange={(e) => setCandidateName(e.target.value)}
                placeholder="Candidate full name"
                className="w-full px-3 py-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] text-xs focus:outline-none focus:border-cyan-400"
              />
            </div>

            <div>
              <label htmlFor="cand-tpl" className="block text-[11px] font-semibold text-[var(--text-muted)] mb-1">
                Template Style
              </label>
              <select
                id="cand-tpl"
                value={templateStyle}
                onChange={(e) => setTemplateStyle(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] text-xs focus:outline-none focus:border-cyan-400"
              >
                <option>Royal Classic (Gold/Cream)</option>
                <option>Modern Minimalist</option>
                <option>Traditional Heritage</option>
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="cand-details" className="block text-[11px] font-semibold text-[var(--text-muted)] mb-1">
              Biodata Details / Notes
            </label>
            <textarea
              id="cand-details"
              rows={3}
              required
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              placeholder="DOB, Height, Education, Occupation, Family details..."
              className="w-full px-3 py-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] text-xs focus:outline-none focus:border-cyan-400"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <label className="inline-flex items-center gap-2 text-xs cursor-pointer">
              <input
                type="checkbox"
                checked={enhancePhoto}
                onChange={(e) => setEnhancePhoto(e.target.checked)}
                className="accent-cyan-400"
              />
              <span>Enable AI Photo Enhancement</span>
            </label>

            <button
              type="submit"
              disabled={jobState === 'submitting'}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold cursor-pointer disabled:opacity-60"
            >
              <Play className="w-3.5 h-3.5" />
              {jobState === 'submitting' ? 'Generating...' : 'Generate Biodata PDF'}
            </button>
          </div>

          {jobMessage && (
            <div
              role="status"
              className={`p-3 rounded-xl border text-xs flex items-start gap-2 ${
                jobState === 'success'
                  ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                  : 'border-amber-500/30 bg-amber-500/10 text-amber-500'
              }`}
            >
              <span>{jobMessage}</span>
            </div>
          )}
        </form>
      </div>
    </section>
  );
}
