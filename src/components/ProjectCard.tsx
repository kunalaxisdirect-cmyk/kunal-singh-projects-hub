import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Bot,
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
import { SITE_CONFIG } from '../config/site';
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

  return (
    <article className="group p-5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] hover:border-sky-400/60 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-sky-500/10 transition-all duration-300 flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between gap-2 mb-4">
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
        <p className="mt-2 text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
          {project.shortDescription}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="px-2 py-0.5 rounded-md bg-[var(--bg-elevated)] text-[11px] font-medium text-[var(--text-muted)]"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {project.slug === 'biodata-creation' ? (
        <div className="mt-5 grid grid-cols-2 gap-2">
          <Link
            to={project.route}
            className="inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl border border-[var(--border-subtle)] hover:border-sky-400 text-xs font-semibold text-[var(--text-main)] transition-colors"
          >
            Inspect
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          {SITE_CONFIG.biodataStudioUrl ? (
            <a
              href={SITE_CONFIG.biodataStudioUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-400 to-sky-500 text-slate-950 text-xs font-bold transition-opacity hover:opacity-95"
            >
              Team Portal
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          ) : (
            <Link
              to={`${project.route}#team-workspace`}
              className="inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-400 to-sky-500 text-slate-950 text-xs font-bold transition-opacity hover:opacity-95"
            >
              Team Portal
            </Link>
          )}
        </div>
      ) : (
        <Link
          to={project.route}
          className="mt-5 inline-flex items-center justify-center gap-1.5 w-full py-2.5 rounded-xl border border-[var(--border-subtle)] hover:border-sky-400 text-xs font-semibold text-sky-600 dark:text-sky-400 transition-colors"
        >
          View Details
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      )}
    </article>
  );
}
