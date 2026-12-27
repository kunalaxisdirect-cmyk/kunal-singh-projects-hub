import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAutoAnimate } from '@formkit/auto-animate/react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ArrowRight, Bot, Cpu, Layers, Search, ShieldCheck, Sparkles, Terminal } from 'lucide-react';
import { ArchitectureDiagram } from '../components/ArchitectureDiagram';
import { ProjectCard } from '../components/ProjectCard';
import { PROJECT_CATEGORIES, PROJECTS, type ProjectCategory } from '../data/projects';

const MOTION_AND_STACK = [
  'GSAP',
  'Lenis',
  'motion.div',
  'React Bits',
  'Anime.js',
  'React Spring',
  'AutoAnimate',
  'Rive',
  'Magic UI',
  'Motion Primitives',
];

const TECH_HIGHLIGHTS = [
  'React + TypeScript',
  'Vite',
  'Tailwind CSS',
  'Cloudflare',
  'Python & FastAPI',
  'Node.js',
  'n8n Local',
  'Local LLMs',
  'Groq AI',
  'Tailscale',
];

const CONSOLE_SYSTEMS = [
  {
    name: 'Smart Biodata Studio',
    meta: 'FastAPI • Python • Template Engine',
    badge: 'Active Dev',
    route: '/projects/biodata-creation/',
  },
  {
    name: 'Smart Biodata Collector',
    meta: 'Intake • Google Sheets • Drive',
    badge: 'Active Dev',
    route: '/projects/biodata-collector/',
  },
  {
    name: 'n8n Local Workflows',
    meta: 'Self-Hosted • Webhooks • Automation',
    badge: 'Operational',
    route: '/projects/n8n-local/',
  },
  {
    name: 'Local AI (Low-End PC)',
    meta: 'Quantized LLMs • GGUF • Offline',
    badge: 'Testing',
    route: '/projects/local-ai-pc/',
  },
];

export function HomePage() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | ProjectCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const heroRef = useRef<HTMLDivElement>(null);
  const [gridRef] = useAutoAnimate<HTMLDivElement>({ duration: 280 });

  useEffect(() => {
    if (!heroRef.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      gsap.from('.gsap-hero-item', {
        y: 20,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }, heroRef);
    return () => ctx.revert();
  }, []);

  const visibleProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PROJECTS.filter((p) => {
      const catOk = selectedCategory === 'All' || p.category === selectedCategory;
      const textOk =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q) ||
        p.technologies.some((t) => t.toLowerCase().includes(q));
      return catOk && textOk;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div>
      {/* Executive Split Hero */}
      <section className="relative overflow-hidden hero-dot-grid border-b border-[var(--border-subtle)]">
        <div
          className="absolute -top-28 left-1/2 -translate-x-1/2 w-[620px] h-[360px] rounded-full blur-3xl pointer-events-none animate-float-slow opacity-65"
          style={{
            background: 'radial-gradient(circle, rgba(34,211,238,0.24), rgba(99,102,241,0.14), transparent 70%)',
          }}
        />
        <div
          ref={heroRef}
          className="relative max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-22 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
        >
          <div className="lg:col-span-7 gsap-hero-item">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-cyan-400/30 bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 text-xs font-semibold mb-6">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <Sparkles className="w-3.5 h-3.5" />
              <span>By Kunal Singh • Autonomous Systems Hub</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-[3.35rem] font-extrabold tracking-tight leading-[1.08]">
              Engineering <span className="shiny-text">Autonomous AI</span> &amp; Zero-Cost Automation
            </h1>

            <p className="mt-5 text-sm sm:text-base text-[var(--text-muted)] max-w-xl leading-relaxed">
              A unified public engineering showcase featuring <strong>Smart Biodata Studio</strong>,{' '}
              <strong>n8n Local Workflows</strong>, <strong>Low-End PC Local AI</strong>, and{' '}
              <strong>Trading Automation</strong>—isolated from private Tailscale servers.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/portal/"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-cyan-400 to-sky-500 hover:opacity-95 text-slate-950 font-bold text-sm shadow-lg shadow-cyan-500/20 transition-all"
              >
                Open Biodata Portal
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="#showcase"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] hover:border-cyan-400/50 text-sm font-semibold transition-all"
              >
                Explore All {PROJECTS.length} Systems
              </a>
              <Link
                to="/technology/"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] hover:border-cyan-400/50 text-sm font-semibold transition-all"
              >
                Inspect Architecture
              </Link>
            </div>

            <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
              <div className="p-3.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)]">
                <div className="text-[var(--text-muted)]">Public Cost</div>
                <div className="font-bold text-emerald-500 dark:text-emerald-400 mt-0.5 text-sm">₹0 / mo</div>
              </div>
              <div className="p-3.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)]">
                <div className="text-[var(--text-muted)]">Platforms</div>
                <div className="font-bold mt-0.5 text-sm">{PROJECTS.length} Systems</div>
              </div>
              <div className="p-3.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)]">
                <div className="text-[var(--text-muted)]">Private Mesh</div>
                <div className="font-bold text-cyan-500 dark:text-cyan-400 mt-0.5 text-sm">Tailscale</div>
              </div>
              <div className="p-3.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)]">
                <div className="text-[var(--text-muted)]">SEO Ready</div>
                <div className="font-bold mt-0.5 text-sm">17 Routes</div>
              </div>
            </div>
          </div>

          {/* Interactive System Console */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12 }}
            whileHover={{ y: -4 }}
            className="lg:col-span-5"
          >
            <div className="rounded-3xl border border-cyan-400/25 bg-[var(--bg-card)] glass-panel p-5 shadow-2xl shadow-cyan-500/10">
              <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-3 mb-4">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                </div>
                <span className="text-[11px] font-mono text-[var(--text-muted)]">kunal-ecosystem.json</span>
              </div>

              <div className="space-y-2.5 text-xs">
                {CONSOLE_SYSTEMS.map((item) => (
                  <Link
                    key={item.route}
                    to={item.route}
                    className="w-full p-3.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] hover:border-cyan-400/60 transition-all flex items-center justify-between"
                  >
                    <div>
                      <div className="font-bold text-[var(--text-main)]">{item.name}</div>
                      <div className="text-[11px] text-[var(--text-muted)] mt-0.5">{item.meta}</div>
                    </div>
                    <span className="px-2.5 py-0.5 rounded-full bg-cyan-500/15 text-cyan-600 dark:text-cyan-400 text-[10px] font-semibold">
                      {item.badge}
                    </span>
                  </Link>
                ))}
              </div>

              <div className="mt-4 pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between text-[11px] text-[var(--text-muted)]">
                <span>Select any system to inspect</span>
                <span className="text-emerald-500 dark:text-emerald-400 font-mono">Zero-Trust Isolated ✓</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Clean Single Motion Skills Marquee */}
        <div className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] py-3 overflow-hidden">
          <div className="animate-marquee gap-4 text-[11px] font-semibold text-[var(--text-muted)]">
            {[...MOTION_AND_STACK, ...MOTION_AND_STACK].map((item, idx) => (
              <span
                key={`${item}-${idx}`}
                className="whitespace-nowrap px-3.5 py-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)]"
              >
                ✦ {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Flagship Editorial Spotlight */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-16 pb-4">
        <div className="mb-7">
          <span className="text-xs font-semibold text-cyan-500 dark:text-cyan-400 uppercase tracking-widest">
            Flagship Platforms
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight mt-1">Smart Biodata Ecosystem</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 rounded-3xl border border-cyan-400/25 bg-gradient-to-b from-cyan-500/10 to-[var(--bg-card)] hover:-translate-y-1 transition-all">
            <div className="flex items-center justify-between mb-3">
              <span className="px-3 py-1 rounded-full bg-cyan-500/15 text-cyan-600 dark:text-cyan-400 text-xs font-semibold">
                Generator Engine
              </span>
              <span className="text-xs font-mono text-[var(--text-muted)]">FastAPI • Python</span>
            </div>
            <h3 className="text-xl font-bold">Smart Biodata Studio</h3>
            <p className="mt-2 text-sm text-[var(--text-muted)] leading-relaxed">
              Automated biodata creation, image enhancement, and template formatting studio operating via private core
              server with optional Colab batch compute.
            </p>
            <div className="mt-4 p-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] animate-float-slow">
              <svg viewBox="0 0 360 110" className="w-full h-auto" aria-hidden="true">
                <rect x="4" y="4" width="352" height="102" rx="10" fill="rgba(15,23,42,0.85)" stroke="#22d3ee" strokeOpacity="0.4" />
                <rect x="16" y="16" width="58" height="78" rx="8" fill="rgba(34,211,238,0.16)" stroke="#22d3ee" strokeOpacity="0.5" />
                <circle cx="45" cy="42" r="12" fill="#22d3ee" fillOpacity="0.35" />
                <rect x="88" y="18" width="136" height="11" rx="5" fill="#22d3ee" fillOpacity="0.7" />
                <rect x="88" y="38" width="240" height="7" rx="3.5" fill="#94a3b8" fillOpacity="0.3" />
                <rect x="88" y="53" width="195" height="7" rx="3.5" fill="#94a3b8" fillOpacity="0.25" />
                <rect x="88" y="68" width="215" height="7" rx="3.5" fill="#94a3b8" fillOpacity="0.25" />
                <rect x="262" y="16" width="76" height="18" rx="9" fill="#10b981" fillOpacity="0.25" stroke="#10b981" strokeOpacity="0.5" />
                <text x="300" y="28" textAnchor="middle" fill="#34d399" fontSize="9" fontWeight="700">PDF READY</text>
              </svg>
            </div>
            <Link
              to="/projects/biodata-creation/"
              className="mt-5 inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-cyan-500/15 hover:bg-cyan-500/25 text-cyan-600 dark:text-cyan-400 text-xs font-semibold transition-colors"
            >
              Inspect Smart Biodata Studio <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="p-6 rounded-3xl border border-indigo-400/25 bg-gradient-to-b from-indigo-500/10 to-[var(--bg-card)] hover:-translate-y-1 transition-all">
            <div className="flex items-center justify-between mb-3">
              <span className="px-3 py-1 rounded-full bg-indigo-500/15 text-indigo-600 dark:text-indigo-400 text-xs font-semibold">
                Intake Pipeline
              </span>
              <span className="text-xs font-mono text-[var(--text-muted)]">Sheets • Drive • Tailscale</span>
            </div>
            <h3 className="text-xl font-bold">Smart Biodata Collector</h3>
            <p className="mt-2 text-sm text-[var(--text-muted)] leading-relaxed">
              Structured intake, field validation, and automated archiving of biodata records into Google Sheets and
              Google Drive with private collector links isolated.
            </p>
            <div className="mt-4 p-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] animate-float-slow">
              <svg viewBox="0 0 360 110" className="w-full h-auto" aria-hidden="true">
                <rect x="8" y="24" width="88" height="62" rx="10" fill="rgba(15,23,42,0.85)" stroke="#818cf8" strokeOpacity="0.5" />
                <text x="52" y="51" textAnchor="middle" fill="#f8fafc" fontSize="10" fontWeight="700">Intake</text>
                <text x="52" y="67" textAnchor="middle" fill="#94a3b8" fontSize="9">Validated</text>
                <line x1="96" y1="55" x2="136" y2="55" stroke="#818cf8" strokeWidth="2" className="animate-dash-flow" />
                <rect x="136" y="24" width="88" height="62" rx="10" fill="rgba(15,23,42,0.85)" stroke="#22d3ee" strokeOpacity="0.5" />
                <text x="180" y="51" textAnchor="middle" fill="#f8fafc" fontSize="10" fontWeight="700">Parser</text>
                <text x="180" y="67" textAnchor="middle" fill="#94a3b8" fontSize="9">Core Server</text>
                <line x1="224" y1="55" x2="264" y2="55" stroke="#34d399" strokeWidth="2" className="animate-dash-flow" />
                <rect x="264" y="24" width="88" height="62" rx="10" fill="rgba(15,23,42,0.85)" stroke="#34d399" strokeOpacity="0.5" />
                <text x="308" y="51" textAnchor="middle" fill="#34d399" fontSize="10" fontWeight="700">Sheets</text>
                <text x="308" y="67" textAnchor="middle" fill="#94a3b8" fontSize="9">&amp; Drive</text>
              </svg>
            </div>
            <Link
              to="/projects/biodata-collector/"
              className="mt-5 inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-indigo-500/15 hover:bg-indigo-500/25 text-indigo-600 dark:text-indigo-400 text-xs font-semibold transition-colors"
            >
              Inspect Smart Biodata Collector <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Interactive 11-System Matrix */}
      <section id="showcase" className="max-w-6xl mx-auto px-4 sm:px-6 py-14">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">All {PROJECTS.length} Systems &amp; Projects</h2>
            <p className="mt-1 text-sm text-[var(--text-muted)]">
              Filter by category or search across every platform in Kunal Singh Projects Hub.
            </p>
          </div>
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-[var(--text-muted)] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search projects or tech..."
              aria-label="Search projects"
              className="w-full pl-10 pr-4 py-2.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] text-sm focus:outline-none focus:border-cyan-400"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects by category">
            {PROJECT_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                    active
                      ? 'bg-cyan-400 text-slate-950'
                      : 'border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-muted)] hover:border-cyan-400/50'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
          <Link
            to="/projects/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-500 dark:text-cyan-400 hover:underline"
          >
            Full Project Dashboard
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {visibleProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>

      {/* Architecture Overview */}
      <section className="border-y border-[var(--border-subtle)] bg-[var(--bg-surface)] py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-8">
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Public Portfolio + Private Core Server</h2>
            <p className="mt-2 text-sm text-[var(--text-muted)]">
              Public pages stay online 24/7 on Cloudflare for Google indexing, while your Android phone server and bots
              remain safely isolated behind Tailscale.
            </p>
          </div>
          <ArchitectureDiagram />
        </div>
      </section>

      {/* Technology Stack & About Summary */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16 grid grid-cols-1 lg:grid-cols-2 gap-10">
        <div className="p-6 rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)]">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-cyan-500 dark:text-cyan-400 mb-3">
            <Layers className="w-4 h-4" />
            TECHNOLOGY STACK
          </div>
          <h2 className="text-xl font-bold mb-2">Built for Speed &amp; Zero Recurring Cost</h2>
          <p className="text-sm text-[var(--text-muted)] mb-5">
            Modern React + TypeScript frontend paired with Python, FastAPI, Node.js, n8n Local, Local LLMs, and Groq
            AI integrations on private hardware.
          </p>
          <div className="flex flex-wrap gap-2 mb-6">
            {TECH_HIGHLIGHTS.map((item) => (
              <span
                key={item}
                className="px-3 py-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-xs font-medium"
              >
                {item}
              </span>
            ))}
          </div>
          <Link
            to="/technology/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-500 dark:text-cyan-400 hover:underline"
          >
            Explore Full Tech Stack <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="p-6 rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] flex flex-col justify-between">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-500 dark:text-emerald-400 mb-3">
              <Terminal className="w-4 h-4" />
              ABOUT THE ECOSYSTEM
            </div>
            <h2 className="text-xl font-bold mb-2">Practical Automation &amp; AI Engineering</h2>
            <p className="text-sm text-[var(--text-muted)] leading-relaxed">
              Every system in Kunal Singh Projects Hub solves a real workflow problem—from Smart Biodata Studio and
              n8n Local Workflows to Low-End PC AI and Trading Automation—without recurring cloud bills.
            </p>
            <div className="mt-5 grid grid-cols-3 gap-3 text-xs">
              <div className="p-3 rounded-2xl bg-[var(--bg-elevated)]">
                <Bot className="w-4 h-4 text-cyan-400 mb-1" />
                <div className="font-semibold">Multi-Bot</div>
              </div>
              <div className="p-3 rounded-2xl bg-[var(--bg-elevated)]">
                <Cpu className="w-4 h-4 text-indigo-400 mb-1" />
                <div className="font-semibold">Local AI</div>
              </div>
              <div className="p-3 rounded-2xl bg-[var(--bg-elevated)]">
                <ShieldCheck className="w-4 h-4 text-emerald-400 mb-1" />
                <div className="font-semibold">Zero-Trust</div>
              </div>
            </div>
          </div>
          <div className="mt-6 flex flex-wrap gap-4">
            <Link
              to="/about/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-500 dark:text-cyan-400 hover:underline"
            >
              Read About Kunal Singh <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              to="/contact/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text-muted)] hover:text-cyan-400"
            >
              Get in Touch <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
