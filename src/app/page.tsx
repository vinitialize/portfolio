import type { CSSProperties } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  Container,
  Database,
  Layout,
  Mail,
  Server,
  Sparkles,
  type LucideIcon,
} from "lucide-react";

const SKILL_GROUP_ICONS: Record<string, LucideIcon> = {
  "Programming Languages": Code2,
  Frontend: Layout,
  "Backend & APIs": Server,
  "AI & Data": Database,
  "DevOps & Testing": Container,
  "AI Tooling": Sparkles,
};
import { AnimatedMetric } from "@/components/AnimatedMetric";
import { CopyEmailButton } from "@/components/CopyEmailButton";
import { GlassCursorEffect } from "@/components/GlassCursorEffect";
import { Navbar } from "@/components/Navbar";
import { PipelineVisual } from "@/components/PipelineVisual";
import { ProjectsSection } from "@/components/ProjectsSection";
import { RevealObserver } from "@/components/RevealObserver";
import { PORTFOLIO } from "@/data/portfolio";

function revealStyle(index: number): CSSProperties {
  return { "--reveal-index": index } as CSSProperties;
}

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
    </svg>
  );
}

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
    </svg>
  );
}

export default function HomePage() {
  const { email, github, linkedin } = PORTFOLIO.socials;

  return (
    <div id="top" className="relative min-h-screen overflow-x-clip bg-[var(--bg)] text-[var(--text)]">
      <GlassCursorEffect />
      <RevealObserver />
      <div
        aria-hidden="true"
        className="bg-ambient-hue pointer-events-none fixed inset-0 z-0"
      />
      <div className="relative z-10">
      <Navbar />

      <main>
        {/* Hero */}
        <section className="border-b border-[var(--border)]">
          <div className="mx-auto grid max-w-6xl items-end gap-12 px-6 py-20 md:py-28 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
            <div>
              <p className="animate-hero-enter text-sm font-medium text-[var(--text-muted)]">
                {PORTFOLIO.location}
                <span aria-hidden="true" className="mx-2 text-[var(--border)]">/</span>
                <span className="text-[var(--text)]">{PORTFOLIO.role}</span>
              </p>

              <h1
                className="animate-hero-enter mt-5 text-balance text-5xl font-semibold tracking-[-0.035em] text-[var(--text)] sm:text-6xl lg:text-[4.25rem] lg:leading-[1.02]"
                style={{ animationDelay: "40ms" }}
              >
                {PORTFOLIO.name}
              </h1>

              <p
                className="animate-hero-enter mt-4 max-w-[26ch] font-[family-name:var(--font-display)] text-2xl font-normal leading-snug tracking-[-0.02em] text-[var(--text-muted)] sm:text-[1.75rem]"
                style={{ animationDelay: "90ms" }}
              >
                Full-stack engineer turning ideas into{" "}
                <span className="text-highlighter text-highlighter-wipe font-medium text-[var(--text)]">
                  shipped web &amp; AI products
                </span>
                .
              </p>

              <p
                className="animate-hero-enter mt-6 max-w-[60ch] text-base leading-relaxed text-[var(--text-muted)]"
                style={{ animationDelay: "140ms" }}
              >
                {PORTFOLIO.intro}
              </p>

              <div
                className="animate-hero-enter mt-9 flex flex-wrap items-center gap-3"
                style={{ animationDelay: "190ms" }}
              >
                <a
                  href="#projects"
                  className="press-feedback inline-flex items-center gap-2 rounded-lg bg-[var(--accent)] px-5 py-2.5 text-sm font-medium text-[var(--accent-contrast)] hover:opacity-90"
                >
                  View projects
                  <ArrowRight aria-hidden="true" className="arrow-nudge-right h-4 w-4" />
                </a>
                {email && (
                  <a
                    href={`mailto:${email}`}
                    className="press-feedback inline-flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-5 py-2.5 text-sm font-medium text-[var(--text)] hover:border-[var(--accent)]/60"
                  >
                    <Mail aria-hidden="true" className="h-4 w-4" />
                    Email me
                  </a>
                )}
              </div>
            </div>

            <div className="hidden lg:block">
              <PipelineVisual />
            </div>
          </div>
        </section>

        {/* Impact metrics — frosted glass hairline band with animated ticks */}
        <section
          aria-label="Selected outcomes"
          data-glass-hover
          className="glass-band border-b border-[var(--glass-border)]"
        >
          <div className="mx-auto max-w-6xl px-6">
            <dl className="grid divide-y divide-[var(--glass-border)] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
              {PORTFOLIO.metrics.map((metric, index) => (
                <div
                  key={metric.label}
                  className={`animate-metric-enter group py-8 sm:px-6 lg:first:pl-0 lg:last:pr-0 ${
                    index >= 2 ? "sm:border-t sm:border-[var(--glass-border)] lg:border-t-0" : ""
                  } ${index % 2 === 1 ? "sm:border-l sm:border-[var(--glass-border)] lg:border-l-0" : "sm:pl-0 lg:pl-6"}`}
                  style={{ animationDelay: `${index * 70}ms` }}
                >
                  <div
                    aria-hidden="true"
                    className="metric-tick-bar mb-4 h-px w-8 bg-[var(--accent)]"
                    style={{ animationDelay: `${index * 80}ms` }}
                  />
                  <dt className="sr-only">{metric.label}</dt>
                  <dd className="font-[family-name:var(--font-display)] text-4xl font-semibold tracking-[-0.03em] tabular-nums text-[var(--text)]">
                    <AnimatedMetric value={metric.value} delayMs={index * 70} />
                  </dd>
                  <p className="mt-2 max-w-[24ch] text-xs leading-relaxed text-[var(--text-muted)]">
                    {metric.label}
                  </p>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Projects */}
        <ProjectsSection />

        {/* Experience — open editorial timeline */}
        <section
          id="experience"
          className="scroll-mt-20 border-t border-[var(--border)] py-20"
        >
          <div className="mx-auto max-w-6xl px-6">
            <div data-reveal>
              <h2 className="text-balance text-3xl font-semibold tracking-[-0.03em] text-[var(--text)] sm:text-4xl">
                Experience
              </h2>
              <p className="mt-2 max-w-[60ch] text-sm leading-relaxed text-[var(--text-muted)]">
                Shipping full-stack MVPs, LLM/RAG integrations, and AWS data pipelines across client and product teams.
              </p>
            </div>

            <div className="mt-12 divide-y divide-[var(--border)] border-y border-[var(--border)]">
              {PORTFOLIO.experience.map((job, index) => (
                <article
                  key={`${job.company}-${job.role}`}
                  data-reveal
                  style={revealStyle(index)}
                  className="grid gap-6 px-2 py-10 transition-colors duration-150 hover:bg-[var(--accent-soft)]/50 sm:px-4 lg:grid-cols-[15rem_1fr] lg:gap-12"
                >
                  <div>
                    <p className="font-mono text-xs font-medium tabular-nums text-[var(--text)]">
                      {job.period}
                    </p>
                    <p className="mt-1 text-xs text-[var(--text-muted)]">
                      {job.location}
                    </p>
                    <p className="mt-3 text-xs text-[var(--text-muted)]">
                      {job.company} ({job.type})
                    </p>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold tracking-[-0.02em] text-[var(--text)]">
                      {job.role}
                    </h3>

                    <ul className="mt-4 max-w-[68ch] space-y-2.5 text-sm leading-relaxed text-[var(--text-muted)]">
                      {job.bullets.map((bullet) => (
                        <li key={bullet} className="grid grid-cols-[0.75rem_1fr] gap-2">
                          <span aria-hidden="true" className="text-[var(--accent)]">
                            &mdash;
                          </span>
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 flex flex-wrap gap-1.5">
                      {job.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-md bg-[var(--surface-muted)] px-2.5 py-1 font-mono text-[11px] text-[var(--text)]/85"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Skills — hairline-ruled capability matrix */}
        <section id="skills" className="scroll-mt-20 border-t border-[var(--border)] py-20">
          <div className="mx-auto max-w-6xl px-6">
            <div data-reveal>
              <h2 className="text-balance text-3xl font-semibold tracking-[-0.03em] text-[var(--text)] sm:text-4xl">
                Skills &amp; technologies
              </h2>
              <p className="mt-2 max-w-[60ch] text-sm leading-relaxed text-[var(--text-muted)]">
                The core languages, frameworks, data layers, and developer tools I use to take projects from idea to production.
              </p>
            </div>

            <dl data-reveal className="mt-12 divide-y divide-[var(--border)] border-y border-[var(--border)]">
              {PORTFOLIO.skillGroups.map((group) => {
                const Icon = SKILL_GROUP_ICONS[group.title] ?? Code2;
                return (
                  <div
                    key={group.title}
                    className="grid gap-4 py-6 lg:grid-cols-[15rem_1fr] lg:items-baseline lg:gap-12"
                  >
                    <dt className="flex items-center gap-2.5 text-sm font-semibold text-[var(--text)]">
                      <Icon
                        aria-hidden="true"
                        className="h-4 w-4 shrink-0 text-[var(--accent)]"
                      />
                      <span>{group.title}</span>
                    </dt>
                    <dd className="flex flex-wrap gap-x-2 gap-y-2">
                      {group.items.map((item) => (
                        <span
                          key={item}
                          className="rounded-md border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 font-mono text-xs text-[var(--text)]"
                        >
                          {item}
                        </span>
                      ))}
                    </dd>
                  </div>
                );
              })}
            </dl>
          </div>
        </section>

        {/* Contact — open editorial glass band */}
        <section
          id="contact"
          className="glass-band scroll-mt-20 border-t border-[var(--glass-border)] py-24"
        >
          <div className="mx-auto max-w-6xl px-6">
            <div data-reveal>
              <h2 className="max-w-[18ch] text-balance text-4xl font-semibold tracking-[-0.035em] text-[var(--text)] sm:text-5xl">
                Let&apos;s build something useful.
              </h2>
              <p className="mt-4 max-w-[58ch] text-base leading-relaxed text-[var(--text-muted)]">
                Available for full-stack product builds, AI/RAG integrations, and data automation workflows. Reach out by email or explore my work on GitHub.
              </p>
            </div>

            <div
              data-reveal
              style={revealStyle(1)}
              className="mt-8 flex flex-wrap gap-3"
            >
              {email && <CopyEmailButton email={email} />}

              <a
                href={github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open GitHub profile"
                className="press-feedback group inline-flex h-11 items-center overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3.5 text-sm font-medium text-[var(--text)] hover:border-[var(--accent)]/60"
              >
                <GitHubIcon className="h-4 w-4 shrink-0" />
                <span className="inline-flex max-w-0 items-center gap-1 overflow-hidden whitespace-nowrap opacity-0 transition-[max-width,opacity,margin] duration-300 ease-[var(--ease-out)] group-hover:ml-2 group-hover:max-w-28 group-hover:opacity-100 group-focus-visible:ml-2 group-focus-visible:max-w-28 group-focus-visible:opacity-100">
                  <span>GitHub</span>
                  <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
                </span>
              </a>

              {linkedin && (
                <a
                  href={linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="press-feedback inline-flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-5 py-2.5 text-sm font-medium text-[var(--text)] hover:border-[var(--accent)]/60"
                >
                  <LinkedInIcon className="h-4 w-4" />
                  LinkedIn
                </a>
              )}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[var(--border)] py-6">
        <div className="mx-auto max-w-6xl px-6">
          <p className="font-mono text-[11px] tracking-wide text-[var(--text-muted)] opacity-70">
            © {new Date().getFullYear()} {PORTFOLIO.name}
            <span aria-hidden="true" className="mx-2 text-[var(--border)]">·</span>
            <span>Built with Next.js + Tailwind CSS</span>
          </p>
        </div>
      </footer>
      </div>
    </div>
  );
}
