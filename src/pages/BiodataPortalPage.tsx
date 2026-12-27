import { Link } from 'react-router-dom';
import { ArrowLeft, ShieldCheck } from 'lucide-react';
import { BiodataTeamWorkspace } from '../components/BiodataTeamWorkspace';

export function BiodataPortalPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          to="/projects/biodata-creation/"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-500 dark:text-sky-400 hover:underline"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Smart Biodata Studio Overview
        </Link>

        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[11px] font-semibold">
          <ShieldCheck className="w-3.5 h-3.5" />
          Protected Core Server Gateway
        </span>
      </div>

      <header className="space-y-2">
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
          Smart Biodata Studio — Team Portal
        </h1>
        <p className="text-sm sm:text-base text-[var(--text-muted)] max-w-2xl leading-relaxed">
          Connect to your running server, verify your team session, and launch Smart Biodata Studio directly from the
          website.
        </p>
      </header>

      <BiodataTeamWorkspace />
    </div>
  );
}
