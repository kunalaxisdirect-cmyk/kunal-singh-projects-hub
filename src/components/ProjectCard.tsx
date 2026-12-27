import { useRef, useState, type MouseEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Bot,
  ChevronDown,
  ChevronUp,
  Cpu,
  ExternalLink,
  FileText,
  FolderInput,
  GitBranch,
  MessageSquare,
  Server,
  TableProperties,
  TrendingUp,
  Users,
  Workflow,
} from 'lucide-react';
import type { ProjectItem, ProjectLogoKey, ProjectStatus } from '../data/projects';

const STATUS_STYLES: Record<ProjectStatus, string> = {
  Operational: 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/30',
  'Active Development': 'bg-sky-500/15 text-sky-600 dark:text-sky-400 border-sky-500/30',
  Testing: 'bg-amber-500/15 text-amber-600 dark:text-amber-400 border-amber-500/30',
  Planned: 'bg-slate-500/15 text-slate-600 dark:text-slate-300 border-slate-500/30',
};

const LOGO_META: Record<ProjectLogoKey, { gradient: string; Icon: typeof Bot }> = {
  trading: { gradient: 'from-emerald-400 to-cyan-500', Icon: TrendingUp },
  jarvis: { gradient: 'from-sky-400 to-indigo-600', Icon: Bot },
  hr: { gradient: 'from-green-400 to-emerald-600', Icon: MessageSquare },
  automation: { gradient: 'from-violet-400 to-indigo-600', Icon: Workflow },
  server: { gradient: 'from-amber-400 to-orange-600', Icon: Server },
  'biodata-studio': { gradient: 'from-cyan-400 to-blue-600', Icon: FileText },
  'biodata-collector': { gradient: 'from-indigo-400 to-purple-600', Icon: FolderInput },
  'team-tracker': { gradient: 'from-pink-400 to-rose-600', Icon: Users },
  'sheet-tracker': { gradient: 'from-teal-400 to-emerald-600', Icon: TableProperties },
  n8n: { gradient: 'from-orange-400 to-rose-500', Icon: GitBranch },
  'local-ai': { gradient: 'from-fuchsia-400 to-indigo-600', Icon: Cpu },
};

export function ProjectCard({ project }: { project: ProjectItem }) {
  const { gradient, Icon } = LOGO_META[project.logo];
  const cardRef = useRef<HTMLElement>(null);
  const [expanded, setExpanded] = useState(false);

  function handleMouseMove(e: MouseEvent<HTMLElement>) {
    const el = cardRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    el.style.setProperty('--mx', `${x}px`);
    el.style.setProperty('--my', `${y}px`);
    const rx = (y / r.height - 0.5) * -4;
    const ry = (x / r.width - 0.5) * 4;
    el.style.transform = `perspective(800px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-3px)`;
  }

  function handleMouseLeave() {
    const el = cardRef.current;
    if (el) el.style.transform = '';
  }

  return (
    <article
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`reel-card glass-panel p-5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] shadow-lg flex flex-col justify-between ${
        expanded ? 'border-beam md:col-span-2 lg:col-span-3' : ''
      }`}
    >
      <div>
        <div className="flex items-center justify-between gap-2 mb-3.5">
          <div className="flex items-center gap-2.5">
            <span
              className={`w-9 h-9 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center text-white shadow-md shrink-0`}
            >
              <Icon className="w-4 h-4" />
            </span>
            <span className="text-xs font-medium text-[var(--text-muted)]">{project.category}</span>
          </div>
          <span
            className={`px-2.5 py-0.5 rounded-full border text-[11px] font-semibold shrink-0 ${STATUS_STYLES[project.status]}`}
          >
            {project.status}
          </span>
        </div>

        <h3 className="text-base font-bold leading-snug text-[var(--text-main)]">{project.name}</h3>
        <p className="mt-1.5 text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">{project.shortDescription}</p>

        {/* Live Animated Mini-Visualizer */}
        {project.slug === 'jarvis' ? (
          <div className="mt-3 px-3 py-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] flex items-center justify-between">
            <div className="flex items-end gap-1 h-4">
              <span className="w-1 h-full bg-cyan-400 rounded-full eq-bar" />
              <span className="w-1 h-full bg-blue-500 rounded-full eq-bar" style={{ animationDelay: '0.15s' }} />
              <span className="w-1 h-full bg-purple-500 rounded-full eq-bar" style={{ animationDelay: '0.3s' }} />
              <span className="w-1 h-full bg-cyan-400 rounded-full eq-bar" style={{ animationDelay: '0.45s' }} />
            </div>
            <span className="text-[11px] font-mono text-sky-500 dark:text-sky-400 font-semibold">
              Neural Voice Active
            </span>
          </div>
        ) : project.slug === 'ai-trading' ? (
          <div className="mt-3 px-3 py-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] flex items-center justify-between">
            <svg viewBox="0 0 120 22" className="w-24 h-5" aria-hidden="true">
              <path
                d="M2 18 L24 14 L46 16 L70 8 L96 10 L118 3"
                fill="none"
                stroke="#10b981"
                strokeWidth="2"
                className="spark-line"
              />
            </svg>
            <span className="text-[11px] font-mono text-emerald-500 font-bold">NIFTY Live</span>
          </div>
        ) : (
          <div className="mt-3 relative h-1.5 w-full rounded-full bg-[var(--bg-elevated)] overflow-hidden packet-bar" />
        )}

        <div className="mt-3 flex flex-wrap gap-1.5">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="px-2 py-0.5 rounded-md bg-[var(--bg-elevated)] text-[11px] font-medium text-[var(--text-muted)]"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Expandable 4-Stage Architecture Model */}
        {expanded && (
          <div className="mt-4 pt-4 border-t border-[var(--border-subtle)] space-y-2.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-sky-500 dark:text-sky-400">Live 4-Stage Architecture Model</span>
              <span className="font-mono text-emerald-500 font-semibold">● Isolated Portal Ready</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
              {project.architectureFlow.map((stage, idx) => (
                <div
                  key={stage}
                  className="p-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-xs"
                >
                  <div className="font-mono text-[10px] font-bold text-sky-500 dark:text-sky-400">0{idx + 1}</div>
                  <div className="font-semibold text-[var(--text-main)] mt-0.5">{stage}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="mt-4 pt-3 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          className="inline-flex items-center gap-1 text-xs font-bold text-sky-500 dark:text-sky-400 cursor-pointer hover:underline"
        >
          {expanded ? 'Collapse Model' : 'Inspect Model'}
          {expanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
        </button>

        <div className="flex items-center gap-2">
          <Link
            to={project.route}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-[var(--border-subtle)] text-xs font-semibold text-[var(--text-main)] hover:border-sky-400 transition-colors"
          >
            Details
            <ArrowRight className="w-3 h-3" />
          </Link>
          <Link
            to={`${project.route}#team-workspace`}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-gradient-to-r from-cyan-400 to-blue-600 text-white text-xs font-bold shadow hover:opacity-95 transition-opacity"
          >
            Open Portal
            <ExternalLink className="w-3 h-3" />
          </Link>
        </div>
      </div>
    </article>
  );
}
