import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Info, Layers, Rocket, ShieldAlert } from 'lucide-react';
import { ProjectPortalWorkspace } from '../components/BiodataTeamWorkspace';
import { getProjectBySlug } from '../data/projects';
import { NotFoundPage } from './NotFoundPage';

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const project = slug ? getProjectBySlug(slug) : undefined;

  if (!project) {
    return <NotFoundPage />;
  }

  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
      <Link
        to="/projects/"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-500 dark:text-sky-400 hover:underline mb-6"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        Back to All Projects
      </Link>

      <header className="mb-10">
        <div className="flex flex-wrap items-center gap-2 mb-3">
          <span className="px-2.5 py-1 rounded-md bg-sky-500/15 text-sky-600 dark:text-sky-400 text-xs font-semibold">
            {project.category}
          </span>
          <span className="px-2.5 py-1 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-card)] text-xs font-semibold">
            Status: {project.status}
          </span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">{project.name}</h1>
        <p className="mt-3 text-base text-[var(--text-muted)] leading-relaxed">{project.introduction}</p>
      </header>

      <div className="space-y-8">
        {/* Dedicated Isolated Live Portal for the current project */}
        <ProjectPortalWorkspace
          key={project.slug}
          projectSlug={project.slug}
          projectName={project.shortName}
        />

        {/* Status & Transparency Note */}
        <section className="p-4 rounded-xl border border-amber-500/30 bg-amber-500/10 flex items-start gap-3 text-xs sm:text-sm">
          <Info className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
          <div>
            <strong className="block text-[var(--text-main)]">Development Status Note</strong>
            <span className="text-[var(--text-muted)]">{project.statusNote}</span>
          </div>
        </section>

        {/* Objective */}
        <section className="p-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)]">
          <h2 className="text-xl font-bold mb-2">Objective</h2>
          <p className="text-sm text-[var(--text-muted)] leading-relaxed">{project.objective}</p>
        </section>

        {/* Features */}
        <section className="p-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)]">
          <h2 className="text-xl font-bold mb-4">Key Features</h2>
          <ul className="space-y-2.5">
            {project.features.map((feature) => (
              <li key={feature} className="flex items-start gap-2.5 text-sm text-[var(--text-muted)]">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Technology Used */}
        <section className="p-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)]">
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
            <Layers className="w-5 h-5 text-sky-400" />
            Technology Used
          </h2>
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-xs font-semibold"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>

        {/* Architecture Overview & Diagram */}
        <section className="p-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)]">
          <h2 className="text-xl font-bold mb-2">Architecture Overview</h2>
          <p className="text-sm text-[var(--text-muted)] leading-relaxed mb-5">{project.architectureOverview}</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {project.architectureFlow.map((step, index) => (
              <div key={step} className="p-3.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]">
                <div className="text-[11px] font-bold text-sky-500 dark:text-sky-400 mb-1">STAGE {index + 1}</div>
                <div className="text-xs font-medium leading-snug">{step}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Future Plans */}
        <section className="p-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)]">
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
            <Rocket className="w-5 h-5 text-indigo-400" />
            Future Development Plans
          </h2>
          <ul className="space-y-2 text-sm text-[var(--text-muted)] list-disc pl-5">
            {project.futurePlans.map((plan) => (
              <li key={plan}>{plan}</li>
            ))}
          </ul>
        </section>

        {/* Security / Placeholder Notice */}
        <section className="p-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] flex items-start gap-3 text-xs text-[var(--text-muted)]">
          <ShieldAlert className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
          <span>{project.placeholdersNote}</span>
        </section>
      </div>
    </article>
  );
}
