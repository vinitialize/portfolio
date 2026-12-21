"use client";

import { CalendarDays } from "lucide-react";
import { useEffect, useRef, useState } from "react";

interface DeliveryStage {
  step: string;
  label: string;
  when: string;
  detail: string;
}

const STAGES: DeliveryStage[] = [
  {
    step: "01",
    label: "Prototype",
    when: "Days 1–2",
    detail:
      "MVP scope, user flows, and a clickable demo — built fast with Cursor and Claude Code.",
  },
  {
    step: "02",
    label: "Backend & AI",
    when: "Week 1",
    detail:
      "FastAPI + PostgreSQL APIs, auth, payments, and RAG or agent workflows.",
  },
  {
    step: "03",
    label: "Frontend",
    when: "Week 2",
    detail:
      "Next.js and React interfaces, dashboards, and responsive Tailwind UI.",
  },
  {
    step: "04",
    label: "Test & launch",
    when: "Week 3",
    detail:
      "Pytest + Playwright coverage, CI/CD, and deploys on Vercel, AWS, or Cloud Run.",
  },
];

const STAGE_INTERVAL_MS = 4200;

export function PipelineVisual() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [hovering, setHovering] = useState(false);
  const [focusWithin, setFocusWithin] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const listRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(motionQuery.matches);
    sync();
    motionQuery.addEventListener?.("change", sync);
    return () => motionQuery.removeEventListener?.("change", sync);
  }, []);

  useEffect(() => {
    if (reducedMotion || hovering || focusWithin) return;

    const timer = window.setInterval(() => {
      const list = listRef.current;
      if (!list || document.hidden || list.getClientRects().length === 0) return;
      setActiveIndex((index) => (index + 1) % STAGES.length);
    }, STAGE_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [focusWithin, hovering, reducedMotion]);

  return (
    <div
      data-glass-hover
      style={{ animationDelay: "100ms" }}
      className="animate-hero-enter glass-panel rounded-xl border p-6"
    >
      <div className="flex items-start justify-between gap-3 pb-4">
        <div className="flex items-start gap-3">
          <span
            aria-hidden="true"
            className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--glass-border)] bg-[var(--surface)] text-[var(--accent)]"
          >
            <CalendarDays className="h-4 w-4" />
          </span>
          <div>
            <p className="text-sm font-semibold tracking-[-0.01em] text-[var(--text)]">
              Delivery plan
            </p>
            <p className="mt-0.5 text-[11px] leading-snug text-[var(--text-muted)]">
              What you get, milestone by milestone
            </p>
          </div>
        </div>
        <span className="mt-0.5 shrink-0 rounded-md border border-[var(--glass-border)] bg-[var(--surface)] px-2 py-1 font-mono text-[10px] tabular-nums text-[var(--text-muted)]">
          ~3 weeks
        </span>
      </div>

      <ol
        ref={listRef}
        aria-label="Delivery milestones"
        className="relative"
        onMouseEnter={() => setHovering(true)}
        onMouseLeave={() => setHovering(false)}
        onFocusCapture={() => setFocusWithin(true)}
        onBlurCapture={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
            setFocusWithin(false);
          }
        }}
      >
        {STAGES.map((stage, index) => {
          const isActive = index === activeIndex;
          const isPast = index < activeIndex;

          return (
            <li key={stage.step} className="relative">
              {index < STAGES.length - 1 && (
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute left-3 top-5 -bottom-5 w-px -translate-x-1/2 transition-colors duration-500 ${
                    isPast ? "bg-[var(--accent)]/45" : "bg-[var(--glass-border)]"
                  }`}
                />
              )}

              <button
                type="button"
                onClick={() => setActiveIndex(index)}
                onMouseEnter={() => setActiveIndex(index)}
                onFocus={() => setActiveIndex(index)}
                aria-current={isActive ? "step" : undefined}
                className="group grid w-full cursor-pointer grid-cols-[1.5rem_1fr] items-start gap-x-3 rounded-lg py-2.5 text-left"
              >
                <span
                  aria-hidden="true"
                  className={`relative z-10 -mt-0.5 flex h-6 w-6 items-center justify-center rounded-full border font-mono text-[10px] font-medium tabular-nums transition-[background-color,border-color,color,box-shadow] duration-300 ease-[var(--ease-out)] ${
                    isActive
                      ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-contrast)] shadow-[0_0_0_4px_var(--accent-soft)]"
                      : isPast
                        ? "border-[var(--accent)]/45 bg-[var(--accent-soft)] text-[var(--accent)]"
                        : "border-[var(--glass-border)] bg-[var(--surface)] text-[var(--text-muted)]"
                  }`}
                >
                  {stage.step}
                </span>

                <span className="min-w-0">
                  <span className="flex items-center justify-between gap-3">
                    <span
                      className={`text-sm font-semibold tracking-[-0.01em] transition-colors duration-200 ${
                        isActive
                          ? "text-[var(--text)]"
                          : "text-[var(--text-muted)]"
                      }`}
                    >
                      {stage.label}
                    </span>
                    <span
                      className={`shrink-0 font-mono text-[10px] tabular-nums transition-colors duration-200 ${
                        isActive
                          ? "text-[var(--accent)]"
                          : "text-[var(--text-muted)]"
                      }`}
                    >
                      {stage.when}
                    </span>
                  </span>

                  <span
                    className={`delivery-detail grid transition-[grid-template-rows,opacity] duration-300 ease-[var(--ease-out)] ${
                      isActive
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <span className="overflow-hidden">
                      <span className="block min-h-[45px] pt-1.5 text-xs leading-relaxed text-[var(--text-muted)]">
                        {stage.detail}
                      </span>
                    </span>
                  </span>
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
