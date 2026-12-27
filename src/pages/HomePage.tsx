import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAutoAnimate } from '@formkit/auto-animate/react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ArrowRight, Bot, Cpu, Layers, Search, ShieldCheck, Terminal } from 'lucide-react';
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
  const [heroTab, setHeroTab] = useState<'studio' | 'mesh' | 'trade'>('studio');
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
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-cyan-400/30 bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 text-xs font-bold mb-6">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span>NEXT-GEN AUTONOMOUS ECOSYSTEM • BY KUNAL SINGH</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-[3.5rem] font-black tracking-tighter leading-[1.04]">
              BUILD <span className="kinetic-text">AUTONOMOUS</span>
              <br />
              AI &amp; LIVE SYSTEMS.
            </h1>

            <p className="mt-5 text-sm sm:text-base text-[var(--text-muted)] max-w-xl leading-relaxed">
              {PROJECTS.length} self-hosted AI, Trading &amp; WhatsApp systems running at{' '}
              <strong className="text-[var(--text-main)]">₹0/month</strong> on Cloudflare + Tailscale Mesh with
              automatic <strong className="text-sky-500 dark:text-sky-400">Phone → Desktop failover</strong>.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/portal/"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 hover:opacity-95 text-white font-extrabold text-sm shadow-xl shadow-blue-500/25 transition-transform hover:scale-105"
              >
                Open Biodata Portal
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="#showcase"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] hover:border-cyan-400/50 text-sm font-bold transition-all"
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

          {/* Interactive 3D Floating Glassmorphic Centerpiece */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="lg:col-span-5 relative py-4"
          >
            <div className="float-3d rounded-3xl border border-cyan-400/30 bg-[var(--bg-card)] glass-panel p-5 shadow-2xl shadow-cyan-500/15 space-y-4">
              <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-3 text-xs">
                <div className="flex items-center gap-1 p-0.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)]">
                  {(['studio', 'mesh', 'trade'] as const).map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setHeroTab(t)}
                      className={`px-2.5 py-1 rounded-full font-bold capitalize cursor-pointer transition-colors ${
                        heroTab === t
                          ? 'bg-gradient-to-r from-cyan-400 to-blue-600 text-white'
                          : 'text-[var(--text-muted)]'
                      }`}
                    >
                      {t === 'trade' ? 'Trading' : t}
                    </button>
                  ))}
                </div>
                <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-500 font-bold text-[11px]">
                  ● LIVE
                </span>
              </div>

              {heroTab === 'studio' && (
                <div className="space-y-3">
                  <div className="p-3.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] space-y-2">
                    <div className="flex justify-between text-xs font-bold">
                      <span>Smart Biodata Studio</span>
                      <span className="text-emerald-500">200 OK</span>
                    </div>
                    <div className="relative h-1.5 w-full rounded-full bg-slate-500/20 overflow-hidden packet-bar" />
                    <div className="text-[11px] text-[var(--text-muted)] font-mono">
                      GFPGAN 2x • Phone Primary Active
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="p-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]">
                      <div className="text-[var(--text-muted)]">Latency</div>
                      <div className="font-black text-sm text-sky-500">31 ms</div>
                    </div>
                    <div className="p-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]">
                      <div className="text-[var(--text-muted)]">Active Bots</div>
                      <div className="font-black text-sm">{PROJECTS.length} / {PROJECTS.length}</div>
                    </div>
                  </div>
                </div>
              )}

              {heroTab === 'mesh' && (
                <div className="space-y-3">
                  <div className="p-3.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] space-y-2 text-xs">
                    <div className="flex justify-between font-bold">
                      <span>Phone ↔ Desktop Mesh</span>
                      <span className="text-cyan-500">3.5s Guard</span>
                    </div>
                    <div className="relative h-1.5 w-full rounded-full bg-slate-500/20 overflow-hidden packet-bar" />
                    <div className="font-mono text-[11px] text-[var(--text-muted)]">
                      Tailscale HTTPS • Zero Public Leak
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="p-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]">
                      <div className="text-[var(--text-muted)]">Primary</div>
                      <div className="font-black text-sm text-emerald-500">Phone</div>
                    </div>
                    <div className="p-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]">
                      <div className="text-[var(--text-muted)]">Backup</div>
                      <div className="font-black text-sm text-sky-500">Desktop</div>
                    </div>
                  </div>
                </div>
              )}

              {heroTab === 'trade' && (
                <div className="space-y-3">
                  <div className="p-3.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] space-y-2">
                    <div className="flex justify-between text-xs font-bold">
                      <span>NIFTY / BANKNIFTY</span>
                      <span className="text-emerald-500">Active Strategy</span>
                    </div>
                    <svg viewBox="0 0 180 40" className="w-full h-10" aria-hidden="true">
                      <path
                        d="M2 34 L30 28 L58 31 L86 16 L114 21 L142 8 L178 4"
                        fill="none"
                        stroke="#10b981"
                        strokeWidth="2.4"
                        className="spark-line"
                      />
                    </svg>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="p-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]">
                      <div className="text-[var(--text-muted)]">Risk Guard</div>
                      <div className="font-black text-sm text-emerald-500">Armed</div>
                    </div>
                    <div className="p-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]">
                      <div className="text-[var(--text-muted)]">Mode</div>
                      <div className="font-black text-sm">Auto</div>
                    </div>
                  </div>
                </div>
              )}

              <div className="pt-2 border-t border-[var(--border-subtle)] flex items-center justify-between text-[11px] text-[var(--text-muted)]">
                <span>Tap any tab to inspect live</span>
                <Link to="/portal/" className="text-sky-500 font-bold hover:underline">
                  Open Portal →
                </Link>
              </div>
            </div>

            <div className="bob-1 hidden sm:block absolute -top-2 right-0 px-3 py-1.5 rounded-full bg-gradient-to-r from-emerald-400 to-cyan-500 text-slate-950 font-extrabold text-xs shadow-lg">
              ⚡ Zero Cost Edge
            </div>
            <div className="bob-2 hidden sm:block absolute -bottom-2 left-0 px-3 py-1.5 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 text-white font-extrabold text-xs shadow-lg">
              ✦ AI + Tailscale Mesh
            </div>
          </motion.div>
        </div>

        {/* Angled Dual-Ribbon Kinetic Marquee */}
        <div className="space-y-2 overflow-hidden py-4">
          <div className="-rotate-1 bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 text-white py-2 shadow-lg">
            <div className="ribbon-l gap-6 text-xs font-black tracking-widest uppercase">
              {[...MOTION_AND_STACK, ...MOTION_AND_STACK].map((item, idx) => (
                <span key={`l-${item}-${idx}`} className="whitespace-nowrap">
                  {item} ✦
                </span>
              ))}
            </div>
          </div>
          <div className="rotate-1 border-y border-[var(--border-subtle)] bg-[var(--bg-surface)] py-2">
            <div className="ribbon-r gap-6 text-xs font-bold tracking-wider uppercase text-[var(--text-muted)]">
              {[...CONSOLE_SYSTEMS, ...CONSOLE_SYSTEMS, ...CONSOLE_SYSTEMS].map((item, idx) => (
                <span key={`r-${item.route}-${idx}`} className="whitespace-nowrap">
                  {item.name} •
                </span>
              ))}
            </div>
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
