import { PORTFOLIO } from "@/data/portfolio";

export function PipelineVisual() {
  const stages = [
    { step: "01", label: "prototype", detail: "Cursor · Claude Code · Prompt Eng" },
    { step: "02", label: "backend", detail: "FastAPI · PostgreSQL · Redis · RAG" },
    { step: "03", label: "frontend", detail: "Next.js · React · Tailwind CSS" },
    { step: "04", label: "verify", detail: "CI/CD · Pytest · Playwright · Vercel" },
  ];

  return (
    <div className="relative overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-sm">
      <div className="mb-5 flex items-center justify-between border-b border-[var(--border)] pb-3.5">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
        </div>
        <span className="font-mono text-xs text-[var(--text-muted)]">
          workflow.yml
        </span>
      </div>

      <div className="space-y-3">
        {stages.map((stage, index) => (
          <div key={stage.step} className="relative flex items-start gap-4">
            <div className="flex flex-col items-center">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--accent)]/35 bg-[var(--accent-soft)] font-mono text-xs font-medium text-[var(--accent)]">
                {stage.step}
              </span>
              {index < stages.length - 1 && (
                <span className="mt-1 h-5 w-px bg-gradient-to-b from-[var(--accent)]/50 to-[var(--border)]" />
              )}
            </div>
            <div className="flex-1 rounded-xl border border-[var(--border)] bg-[var(--surface-muted)]/70 px-4 py-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-sm font-medium text-[var(--text)]">
                  {stage.label}
                </span>
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
              </div>
              <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                {stage.detail}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-[var(--border)] pt-3.5 font-mono text-xs text-[var(--text-muted)]">
        <span>@{PORTFOLIO.handle}</span>
        <span className="text-[var(--accent)]">open to projects</span>
      </div>
    </div>
  );
}
