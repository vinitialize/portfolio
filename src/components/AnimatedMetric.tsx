"use client";

import { useEffect, useRef, useState } from "react";

interface AnimatedMetricProps {
  value: string;
  delayMs?: number;
}

interface ParsedMetric {
  prefix: string;
  target: number;
  suffix: string;
}

function parseMetric(raw: string): ParsedMetric | null {
  const match = /^([^0-9]*)(\d+)(.*)$/.exec(raw.trim());
  if (!match) return null;
  const target = Number.parseInt(match[2], 10);
  if (Number.isNaN(target)) return null;
  return {
    prefix: match[1] ?? "",
    target,
    suffix: match[3] ?? "",
  };
}

export function AnimatedMetric({ value, delayMs = 0 }: AnimatedMetricProps) {
  const [display, setDisplay] = useState(value);
  const hasStartedRef = useRef(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (hasStartedRef.current) return;
    const parsed = parseMetric(value);
    const node = ref.current;
    if (!parsed || !node) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      hasStartedRef.current = true;
      setDisplay(value);
      return;
    }

    let rafId = 0;
    let timeoutId: number | null = null;
    const duration = 900;

    function startTick() {
      if (!parsed) return;
      const startTime = performance.now();

      function frame(now: number) {
        if (!parsed) return;
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.round(eased * parsed.target);
        setDisplay(`${parsed.prefix}${current}${parsed.suffix}`);

        if (progress < 1) {
          rafId = window.requestAnimationFrame(frame);
        } else {
          setDisplay(value);
        }
      }

      rafId = window.requestAnimationFrame(frame);
    }

    function trigger() {
      if (hasStartedRef.current) return;
      hasStartedRef.current = true;
      setDisplay(`${parsed?.prefix ?? ""}0${parsed?.suffix ?? ""}`);
      if (delayMs > 0) {
        timeoutId = window.setTimeout(startTick, delayMs);
      } else {
        startTick();
      }
    }

    if (typeof IntersectionObserver === "undefined") {
      trigger();
      return () => {
        if (timeoutId !== null) window.clearTimeout(timeoutId);
        if (rafId) window.cancelAnimationFrame(rafId);
      };
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          trigger();
        }
      },
      { threshold: 0.2 },
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
      if (timeoutId !== null) window.clearTimeout(timeoutId);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [delayMs, value]);

  return (
    <span ref={ref} className="inline-block tabular-nums">
      <span className="sr-only">{value}</span>
      <span aria-hidden="true">{display}</span>
    </span>
  );
}
