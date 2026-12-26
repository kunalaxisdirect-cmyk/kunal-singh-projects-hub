import { Link } from 'react-router-dom';
import { ArrowRight, Code2, Cpu, Shield } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';

export function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-10">
      <header>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">About {SITE_CONFIG.ownerName}</h1>
        <p className="mt-3 text-base text-[var(--text-muted)] leading-relaxed">
          Builder of AI assistants, market research bots, WhatsApp business automation, and zero-cost multi-bot server
          infrastructure.
        </p>
      </header>

      <section className="p-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] space-y-4">
        <h2 className="text-xl font-bold">Why Kunal Projects Hub Exists</h2>
        <p className="text-sm text-[var(--text-muted)] leading-relaxed">
          Most independent engineering projects stay scattered across scripts, terminals, and local devices.{' '}
          <strong>{SITE_CONFIG.brandName}</strong> unifies them into one clean, Google-searchable public platform—without
          paying for expensive cloud servers or exposing private automation infrastructure.
        </p>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="p-5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)]">
          <Code2 className="w-5 h-5 text-sky-400 mb-3" />
          <h3 className="font-bold text-base mb-1">Full-Stack Automation</h3>
          <p className="text-xs text-[var(--text-muted)] leading-relaxed">
            Combining React, TypeScript, Python, and Node.js to bridge clean public interfaces with practical backend
            workflows.
          </p>
        </div>
        <div className="p-5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)]">
          <Cpu className="w-5 h-5 text-indigo-400 mb-3" />
          <h3 className="font-bold text-base mb-1">₹0 Infrastructure Mindset</h3>
          <p className="text-xs text-[var(--text-muted)] leading-relaxed">
            Using verified free tiers (GitHub, Cloudflare Pages, Tailscale) alongside existing Android hardware.
          </p>
        </div>
        <div className="p-5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)]">
          <Shield className="w-5 h-5 text-emerald-400 mb-3" />
          <h3 className="font-bold text-base mb-1">Security First</h3>
          <p className="text-xs text-[var(--text-muted)] leading-relaxed">
            Public visitors never have access to private bot controls, internal hostnames, or server APIs.
          </p>
        </div>
      </section>

      <div className="flex flex-wrap gap-4">
        <Link
          to="/projects/"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-sky-500 text-slate-950 font-semibold text-sm"
        >
          Explore Projects <ArrowRight className="w-4 h-4" />
        </Link>
        <Link
          to="/contact/"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] text-sm font-medium"
        >
          Contact Kunal
        </Link>
      </div>
    </div>
  );
}
