import type { CSSProperties } from "react";
import { ArrowUpRight, FolderGit2, Globe } from "lucide-react";
import { PORTFOLIO, type Project } from "@/data/portfolio";

function ProjectCard({
  project,
  spanTwo,
  revealIndex,
}: {
  project: Project;
  spanTwo: boolean;
  revealIndex: number;
}) {
  const primaryUrl = project.liveUrl ?? project.repoUrl;

  return (
    <article
      data-glass-hover
      data-reveal
      style={{ "--reveal-index": revealIndex } as CSSProperties}
      className={`card-lift glass-panel group flex flex-col rounded-xl border p-6 hover:border-[var(--accent)]/45 ${
        spanTwo ? "lg:col-span-2 lg:p-8" : ""
      }`}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-3 text-xs text-[var(--text-muted)]">
            <span className="font-mono tabular-nums text-[var(--accent)]">
              {project.year}
            </span>
            <span>{project.category}</span>
            {project.featured && (
              <span className="rounded-sm bg-[var(--accent-soft)] px-2 py-0.5 font-medium text-[var(--accent)]">
                Featured
              </span>
            )}
          </div>
          <h3 className="text-2xl font-semibold tracking-[-0.025em] text-[var(--text)]">
            {project.title}
          </h3>
          <p className="flex items-start gap-1.5 font-mono text-xs text-[var(--text-muted)]">
            {project.liveUrl ? (
              <Globe aria-hidden="true" className="mt-0.5 h-3.5 w-3.5 shrink-0" />
            ) : (
              <FolderGit2 aria-hidden="true" className="mt-0.5 h-3.5 w-3.5 shrink-0" />
            )}
            <span>{project.subtitle}</span>
          </p>
        </div>

        {primaryUrl && (
          <a
            href={primaryUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${project.title}`}
            className="press-feedback inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--border)] text-[var(--text-muted)] group-hover:border-[var(--accent)]/50 group-hover:text-[var(--accent)]"
          >
            <ArrowUpRight aria-hidden="true" className="arrow-nudge-up-right h-4 w-4" />
          </a>
        )}
      </div>

      <div
        className={`mt-5 flex-1 gap-8 ${
          spanTwo ? "grid lg:grid-cols-[1fr_1.1fr] lg:items-start" : ""
        }`}
      >
        <p className="max-w-[65ch] text-sm leading-relaxed text-[var(--text-muted)]">
          {project.summary}
        </p>

        <ul
          className={`divide-y divide-[var(--border)]/70 border-t border-[var(--border)]/70 text-sm leading-relaxed text-[var(--text-muted)] ${
            spanTwo ? "mt-5 lg:mt-0 lg:border-t-0" : "mt-5"
          }`}
        >
          {project.highlights.map((item) => (
            <li key={item} className="py-2.5 first:lg:pt-0">
              {item}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border)]/70 pt-5">
        <div className="flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md bg-[var(--surface-muted)] px-2 py-1 font-mono text-[11px] text-[var(--text)]/85"
            >
              {tag}
            </span>
          ))}
        </div>

        {(project.liveUrl || project.repoUrl) && (
          <div className="flex items-center gap-5 text-sm font-medium">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[var(--text)] underline-offset-4 transition-colors duration-150 hover:text-[var(--accent)] hover:underline"
              >
                Live
                <ArrowUpRight aria-hidden="true" className="arrow-nudge-up-right h-3.5 w-3.5" />
              </a>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[var(--text)] underline-offset-4 transition-colors duration-150 hover:text-[var(--accent)] hover:underline"
              >
                Source
                <ArrowUpRight aria-hidden="true" className="arrow-nudge-up-right h-3.5 w-3.5" />
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}

export function ProjectsSection() {
  const projects = PORTFOLIO.projects;

  return (
    <section id="projects" className="scroll-mt-20 py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div data-reveal className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-balance text-3xl font-semibold tracking-[-0.03em] text-[var(--text)] sm:text-4xl">
              Projects
            </h2>
            <p className="mt-2 max-w-[60ch] text-sm leading-relaxed text-[var(--text-muted)]">
              Production web apps, privacy-first AI systems, and automated data pipelines.
            </p>
          </div>
          <p className="font-mono text-xs tabular-nums text-[var(--text-muted)]">
            {projects.length} shipped
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-2">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              spanTwo={projects.length % 2 === 1 && index === 0}
              revealIndex={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
