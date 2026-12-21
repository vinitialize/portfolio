"use client";

import { ArrowUpRight, FolderGit2, Globe, Star } from "lucide-react";
import { useState } from "react";
import {
  PORTFOLIO,
  PROJECT_CATEGORIES,
  type Project,
  type ProjectCategory,
} from "@/data/portfolio";

function ProjectCard({ project }: { project: Project }) {
  const primaryUrl = project.liveUrl ?? project.repoUrl;

  return (
    <article
      className={`group flex flex-col rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 transition hover:-translate-y-0.5 hover:border-[var(--accent)]/50 ${
        project.featured ? "lg:col-span-2" : ""
      }`}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--surface-muted)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--text-muted)]">
              {project.category}
            </span>
            {project.featured && (
              <span className="inline-flex items-center gap-1 rounded-full border border-[var(--accent)]/35 bg-[var(--accent-soft)] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[var(--accent)]">
                <Star className="h-3 w-3" />
                Featured
              </span>
            )}
            <span className="font-mono text-[11px] text-[var(--text-muted)]">
              {project.year}
            </span>
          </div>
          <h3 className="pt-1 text-xl font-semibold tracking-tight text-[var(--text)]">
            {project.title}
          </h3>
          <p className="flex items-center gap-1.5 font-mono text-xs text-[var(--text-muted)]">
            {project.liveUrl ? (
              <Globe className="h-3.5 w-3.5" />
            ) : (
              <FolderGit2 className="h-3.5 w-3.5" />
            )}
            {project.subtitle}
          </p>
        </div>

        {primaryUrl && (
          <a
            href={primaryUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${project.title}`}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--border)] text-[var(--text-muted)] transition group-hover:border-[var(--accent)]/50 group-hover:text-[var(--accent)]"
          >
            <ArrowUpRight className="h-4 w-4" />
          </a>
        )}
      </div>

      <p className="mt-4 text-sm leading-relaxed text-[var(--text-muted)]">
        {project.summary}
      </p>

      <ul className="mt-4 space-y-1.5 text-sm text-[var(--text-muted)]">
        {project.highlights.map((item) => (
          <li key={item} className="flex items-start gap-2">
            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--accent)]" />
            <span>{item}</span>
          </li>
        ))}
      </ul>

      <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-6">
        <div className="flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md bg-[var(--surface-muted)] px-2 py-1 font-mono text-[11px] text-[var(--text)]/80"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="flex items-center gap-4 text-sm font-medium">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[var(--accent)] transition hover:underline"
            >
              Live site
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[var(--text)] transition hover:text-[var(--accent)]"
            >
              Source
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export function ProjectsSection() {
  const [active, setActive] = useState<ProjectCategory>("All");

  const filtered =
    active === "All"
      ? PORTFOLIO.projects
      : PORTFOLIO.projects.filter((project) => project.category === active);

  return (
    <section id="projects" className="scroll-mt-20 py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
              Selected Work
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[var(--text)] sm:text-4xl">
              Projects &amp; repositories
            </h2>
            <p className="mt-2 max-w-xl text-sm text-[var(--text-muted)]">
              Production web products, AI-assisted tools, Snowflake data apps, and Linux container builds.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-2"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const isSelected = active === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActive(category)}
                  className={`rounded-lg border px-3 py-1.5 font-mono text-xs transition ${
                    isSelected
                      ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]"
                      : "border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] hover:border-[var(--accent)]/40 hover:text-[var(--text)]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-2">
          {filtered.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
