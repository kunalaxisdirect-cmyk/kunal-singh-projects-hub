import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { ProjectItem, ProjectStatus } from '../data/projects';

const STATUS_STYLES: Record<ProjectStatus, string> = {
  Operational: 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/30',
  'Active Development': 'bg-sky-500/15 text-sky-600 dark:text-sky-400 border-sky-500/30',
  Testing: 'bg-amber-500/15 text-amber-600 dark:text-amber-400 border-amber-500/30',
  Planned: 'bg-slate-500/15 text-slate-600 dark:text-slate-300 border-slate-500/30',
};

export function ProjectCard({ project }: { project: ProjectItem }) {
  return (
    <article className="p-5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] hover:border-sky-400/50 transition-all flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="text-xs font-medium text-[var(--text-muted)]">{project.category}</span>
          <span
            className={`px-2.5 py-0.5 rounded-full border text-[11px] font-semibold ${STATUS_STYLES[project.status]}`}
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

      <Link
        to={project.route}
        className="mt-5 inline-flex items-center justify-center gap-1.5 w-full py-2.5 rounded-xl border border-[var(--border-subtle)] hover:border-sky-400 text-xs font-semibold text-sky-600 dark:text-sky-400 transition-colors"
      >
        View Details
        <ArrowRight className="w-3.5 h-3.5" />
      </Link>
    </article>
  );
}
