import { Link } from 'react-router-dom';
import { ArrowRight, Bot, Cpu, Layers, ShieldCheck, Sparkles, Terminal } from 'lucide-react';
import { ArchitectureDiagram } from '../components/ArchitectureDiagram';
import { ProjectCard } from '../components/ProjectCard';
import { PROJECTS } from '../data/projects';

const TECH_HIGHLIGHTS = [
  'React + TypeScript',
  'Vite',
  'Tailwind CSS',
  'Cloudflare Pages',
  'Python',
  'Node.js',
  'Groq API',
  'Google Drive & Sheets',
  'Tailscale',
];

export function HomePage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden hero-dot-grid border-b border-[var(--border-subtle)]">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse 65% 55% at 50% 0%, var(--accent-glow), transparent 72%)',
          }}
        />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-sky-400/30 bg-sky-500/10 text-sky-600 dark:text-sky-400 text-xs font-medium mb-6">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Zero-Cost Digital Ecosystem • Public + Private Hybrid</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight max-w-4xl mx-auto">
            Engineering{' '}
            <span className="bg-gradient-to-r from-sky-400 via-cyan-300 to-indigo-400 bg-clip-text text-transparent">
              AI Systems, Trading Bots
            </span>{' '}
            &amp; Business Automation
          </h1>

          <p className="mt-5 text-sm sm:text-base text-[var(--text-muted)] max-w-2xl mx-auto leading-relaxed">
            Welcome to <strong>Kunal Projects Hub</strong> — a central, Google-searchable public showcase for AI
            assistants, market research automation, HR bots, and multi-bot server architecture, built to operate at ₹0
            hosting cost.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/projects/"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-semibold text-sm shadow-lg shadow-sky-500/20 transition-all"
            >
              Explore All Projects
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/technology/"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] hover:border-sky-400/50 text-sm font-medium transition-all"
            >
              View Architecture
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-3xl mx-auto text-left">
            <div className="p-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)]">
              <div className="text-xs text-[var(--text-muted)]">Hosting Cost</div>
              <div className="mt-1 text-base font-bold text-emerald-500 dark:text-emerald-400">₹0 / month</div>
            </div>
            <div className="p-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)]">
              <div className="text-xs text-[var(--text-muted)]">Public Host</div>
              <div className="mt-1 text-base font-bold">Cloudflare Pages</div>
            </div>
            <div className="p-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)]">
              <div className="text-xs text-[var(--text-muted)]">Private Network</div>
              <div className="mt-1 text-base font-bold text-sky-500 dark:text-sky-400">Tailscale Mesh</div>
            </div>
            <div className="p-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)]">
              <div className="text-xs text-[var(--text-muted)]">Search Readiness</div>
              <div className="mt-1 text-base font-bold">Sitemap + JSON-LD</div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">Featured Systems &amp; Projects</h2>
            <p className="mt-1 text-sm text-[var(--text-muted)]">
              Data-driven project catalog designed to scale as new automation systems are added.
            </p>
          </div>
          <Link
            to="/projects/"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-500 dark:text-sky-400 hover:underline"
          >
            Open Project Dashboard
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {PROJECTS.slice(0, 3).map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>

      {/* Architecture Overview */}
      <section className="border-y border-[var(--border-subtle)] bg-[var(--bg-surface)] py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-8">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">Public Portfolio + Private Phone Server</h2>
            <p className="mt-2 text-sm text-[var(--text-muted)]">
              Public pages stay online 24/7 on Cloudflare Pages for Google indexing, while your Android phone server and
              bots remain safely isolated behind Tailscale.
            </p>
          </div>
          <ArchitectureDiagram />
        </div>
      </section>

      {/* Technology Stack & About Summary */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16 grid grid-cols-1 lg:grid-cols-2 gap-10">
        <div className="p-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)]">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-sky-500 dark:text-sky-400 mb-3">
            <Layers className="w-4 h-4" />
            TECHNOLOGY STACK
          </div>
          <h2 className="text-xl font-bold mb-2">Built for Speed &amp; Zero Recurring Cost</h2>
          <p className="text-sm text-[var(--text-muted)] mb-5">
            Modern React + TypeScript frontend paired with Python, Node.js, Google Workspace APIs, and Groq LLM
            integrations on the private backend.
          </p>
          <div className="flex flex-wrap gap-2 mb-6">
            {TECH_HIGHLIGHTS.map((item) => (
              <span
                key={item}
                className="px-3 py-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-xs font-medium"
              >
                {item}
              </span>
            ))}
          </div>
          <Link to="/technology/" className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-500 dark:text-sky-400 hover:underline">
            Explore Full Tech Stack <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="p-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] flex flex-col justify-between">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-500 dark:text-emerald-400 mb-3">
              <Terminal className="w-4 h-4" />
              ABOUT THE ECOSYSTEM
            </div>
            <h2 className="text-xl font-bold mb-2">Practical Automation &amp; AI Engineering</h2>
            <p className="text-sm text-[var(--text-muted)] leading-relaxed">
              Every system in Kunal Projects Hub solves a real workflow problem—from market research and personal AI
              assistance to WhatsApp recruitment automation—without unnecessary cloud bills.
            </p>
            <div className="mt-5 grid grid-cols-3 gap-3 text-xs">
              <div className="p-3 rounded-xl bg-[var(--bg-elevated)]">
                <Bot className="w-4 h-4 text-sky-400 mb-1" />
                <div className="font-semibold">Multi-Bot</div>
              </div>
              <div className="p-3 rounded-xl bg-[var(--bg-elevated)]">
                <Cpu className="w-4 h-4 text-indigo-400 mb-1" />
                <div className="font-semibold">AI-Driven</div>
              </div>
              <div className="p-3 rounded-xl bg-[var(--bg-elevated)]">
                <ShieldCheck className="w-4 h-4 text-emerald-400 mb-1" />
                <div className="font-semibold">Zero-Trust</div>
              </div>
            </div>
          </div>
          <div className="mt-6 flex flex-wrap gap-4">
            <Link to="/about/" className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-500 dark:text-sky-400 hover:underline">
              Read About Kunal <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link to="/contact/" className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text-muted)] hover:text-sky-400">
              Get in Touch <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
