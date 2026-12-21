import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  GraduationCap,
  Mail,
  MapPin,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { PipelineVisual } from "@/components/PipelineVisual";
import { ProjectsSection } from "@/components/ProjectsSection";
import { PORTFOLIO } from "@/data/portfolio";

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
    <div id="top" className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
      <Navbar />

      <main>
        {/* Hero */}
        <section className="relative overflow-hidden border-b border-[var(--border)]">
          <div className="bg-grid pointer-events-none absolute inset-0 opacity-70 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" />
          <div className="pointer-events-none absolute -top-24 left-1/2 h-80 w-[42rem] -translate-x-1/2 rounded-full bg-[var(--accent)]/12 blur-3xl" />

          <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-6 py-20 md:py-28 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3.5 py-1.5 text-xs text-[var(--text-muted)] shadow-sm">
                <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
                <MapPin className="h-3.5 w-3.5" />
                <span>{PORTFOLIO.location}</span>
                <span className="text-[var(--border)]">|</span>
                <span className="font-mono text-[var(--text)]">{PORTFOLIO.role}</span>
              </div>

              <h1 className="mt-6 text-4xl font-semibold tracking-tight text-[var(--text)] sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08]">
                {PORTFOLIO.name}
                <span className="mt-1 block text-[var(--text-muted)]">
                  {PORTFOLIO.headline}
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-[var(--text-muted)] sm:text-lg">
                {PORTFOLIO.intro}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent)] px-5 py-2.5 text-sm font-medium text-slate-950 transition hover:opacity-90"
                >
                  View projects
                  <ArrowRight className="h-4 w-4" />
                </a>
                {email && (
                  <a
                    href={`mailto:${email}`}
                    className="inline-flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-5 py-2.5 text-sm font-medium text-[var(--text)] transition hover:border-[var(--accent)]/60"
                  >
                    <Mail className="h-4 w-4" />
                    Email me
                  </a>
                )}
                <a
                  href={github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-sm font-medium text-[var(--text)] transition hover:border-[var(--accent)]/60"
                >
                  <GitHubIcon className="h-4 w-4" />
                  GitHub
                  <ArrowUpRight className="h-3.5 w-3.5 text-[var(--text-muted)]" />
                </a>
              </div>

              <div className="mt-8 flex flex-wrap gap-x-5 gap-y-2 font-mono text-xs text-[var(--text-muted)]">
                <span>Next.js</span>
                <span>React</span>
                <span>FastAPI</span>
                <span>PostgreSQL</span>
                <span>RAG / LLMs</span>
                <span>Docker</span>
              </div>
            </div>

            <div className="hidden lg:block">
              <PipelineVisual />
            </div>
          </div>
        </section>

        {/* Impact metrics */}
        <section className="border-b border-[var(--border)] py-12">
          <div className="mx-auto grid max-w-6xl gap-4 px-6 sm:grid-cols-2 lg:grid-cols-4">
            {PORTFOLIO.metrics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5"
              >
                <p className="font-mono text-3xl font-semibold tracking-tight text-[var(--accent)]">
                  {metric.value}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-muted)]">
                  {metric.label}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Projects */}
        <ProjectsSection />

        {/* Experience & Education */}
        <section
          id="experience"
          className="scroll-mt-20 border-y border-[var(--border)] bg-[var(--surface-muted)]/35 py-20"
        >
          <div className="mx-auto max-w-6xl px-6">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
              Background
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[var(--text)] sm:text-4xl">
              Experience &amp; education
            </h2>

            <div className="mt-10 grid gap-6 lg:grid-cols-[1.4fr_0.6fr] lg:items-start">
              <div className="space-y-5">
                {PORTFOLIO.experience.map((job) => (
                  <article
                    key={`${job.company}-${job.role}`}
                    className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="flex items-start gap-3">
                        <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--accent)]/30 bg-[var(--accent-soft)] text-[var(--accent)]">
                          <Briefcase className="h-4 w-4" />
                        </span>
                        <div>
                          <h3 className="text-lg font-semibold tracking-tight text-[var(--text)]">
                            {job.role}
                          </h3>
                          <p className="text-sm text-[var(--text-muted)]">
                            {job.company} · {job.type}
                          </p>
                        </div>
                      </div>
                      <div className="text-left font-mono text-xs text-[var(--text-muted)] sm:text-right">
                        <p className="text-[var(--text)]">{job.period}</p>
                        <p className="mt-0.5">{job.location}</p>
                      </div>
                    </div>

                    <ul className="mt-5 space-y-2 text-sm leading-relaxed text-[var(--text-muted)]">
                      {job.bullets.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-2.5">
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--accent)]" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {job.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-md bg-[var(--surface-muted)] px-2.5 py-1 font-mono text-[11px] text-[var(--text)]/85"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </article>
                ))}
              </div>

              <div className="space-y-5">
                <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--accent)]/30 bg-[var(--accent-soft)] text-[var(--accent)]">
                    <GraduationCap className="h-4 w-4" />
                  </span>
                  <h3 className="mt-4 text-base font-semibold text-[var(--text)]">
                    Education
                  </h3>
                  <p className="mt-2 text-sm font-medium text-[var(--text)]">
                    {PORTFOLIO.education.degree}
                  </p>
                  <p className="mt-1 text-sm text-[var(--text-muted)]">
                    {PORTFOLIO.education.school}
                  </p>
                  <p className="mt-2 font-mono text-xs text-[var(--text-muted)]">
                    {PORTFOLIO.education.period} · {PORTFOLIO.education.location}
                  </p>
                </div>

                <dl className="divide-y divide-[var(--border)] rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-6 py-2">
                  <div className="flex items-center justify-between gap-4 py-3.5">
                    <dt className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
                      Base
                    </dt>
                    <dd className="text-sm font-medium text-[var(--text)]">
                      {PORTFOLIO.location}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-4 py-3.5">
                    <dt className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
                      Focus
                    </dt>
                    <dd className="text-right text-sm font-medium text-[var(--text)]">
                      Full-Stack &amp; AI
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-4 py-3.5">
                    <dt className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
                      GitHub
                    </dt>
                    <dd>
                      <a
                        href={github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-sm text-[var(--accent)] hover:underline"
                      >
                        @{PORTFOLIO.handle}
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="scroll-mt-20 py-20">
          <div className="mx-auto max-w-6xl px-6">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
              Toolkit
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[var(--text)] sm:text-4xl">
              Skills &amp; technologies
            </h2>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {PORTFOLIO.skillGroups.map((group) => (
                <div
                  key={group.title}
                  className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6"
                >
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                    {group.title}
                  </h3>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-md border border-[var(--border)] bg-[var(--surface-muted)] px-2.5 py-1 font-mono text-xs text-[var(--text)]"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section
          id="contact"
          className="scroll-mt-20 border-t border-[var(--border)] py-20"
        >
          <div className="mx-auto max-w-6xl px-6">
            <div className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-8 sm:p-12">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
                Connect
              </p>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[var(--text)] sm:text-4xl">
                Let&apos;s build something useful.
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
                Available for full-stack product builds, AI/RAG integrations, and data automation workflows. Reach out by email or explore my work on GitHub.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                {email && (
                  <a
                    href={`mailto:${email}`}
                    className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent)] px-5 py-2.5 text-sm font-medium text-slate-950 transition hover:opacity-90"
                  >
                    <Mail className="h-4 w-4" />
                    {email}
                  </a>
                )}

                <a
                  href={github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface-muted)] px-5 py-2.5 text-sm font-medium text-[var(--text)] transition hover:border-[var(--accent)]/60"
                >
                  <GitHubIcon className="h-4 w-4" />
                  github.com/{PORTFOLIO.handle}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>

                {linkedin && (
                  <a
                    href={linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface-muted)] px-5 py-2.5 text-sm font-medium text-[var(--text)] transition hover:border-[var(--accent)]/60"
                  >
                    <LinkedInIcon className="h-4 w-4" />
                    LinkedIn
                  </a>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[var(--border)] py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 text-xs text-[var(--text-muted)] sm:flex-row">
          <p>
            © {new Date().getFullYear()} {PORTFOLIO.name} · Built with Next.js &amp; Tailwind CSS
          </p>
          <a
            href={github}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono transition hover:text-[var(--text)]"
          >
            github.com/{PORTFOLIO.handle}
          </a>
        </div>
      </footer>
    </div>
  );
}
