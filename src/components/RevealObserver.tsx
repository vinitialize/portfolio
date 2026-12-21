"use client";

import { useEffect } from "react";

const REVEAL_SELECTOR = "[data-reveal]";

/**
 * Applies a one-time entrance to blocks that start below the fold.
 * Anything already in view is never hidden, and reduced motion opts out.
 */
export function RevealObserver() {
  useEffect(() => {
    const prefersReduced =
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || typeof IntersectionObserver === "undefined") return;

    const pending = Array.from(
      document.querySelectorAll<HTMLElement>(REVEAL_SELECTOR),
    ).filter(
      (element) => element.getBoundingClientRect().top > window.innerHeight * 0.85,
    );

    if (pending.length === 0) return;

    for (const element of pending) {
      element.classList.add("reveal-pending");
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-revealed");
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    );

    for (const element of pending) {
      observer.observe(element);
    }

    return () => observer.disconnect();
  }, []);

  return null;
}
