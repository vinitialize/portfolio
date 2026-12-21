"use client";

import { useEffect } from "react";

export function GlassCursorEffect() {
  useEffect(() => {
    if (typeof window === "undefined") return;

    const canHover = window.matchMedia?.("(hover: hover) and (pointer: fine)").matches;
    const prefersReduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (!canHover || prefersReduced) return;

    let rafId = 0;
    let activeEl: HTMLElement | null = null;
    let lastX = 0;
    let lastY = 0;

    function clearActive() {
      if (activeEl) {
        activeEl.removeAttribute("data-hovered");
        activeEl = null;
      }
    }

    function update() {
      rafId = 0;
      const target = document.elementFromPoint(lastX, lastY);
      const panel = target?.closest<HTMLElement>("[data-glass-hover]") ?? null;

      if (panel !== activeEl) {
        clearActive();
        activeEl = panel;
        if (activeEl) {
          activeEl.setAttribute("data-hovered", "true");
        }
      }

      if (activeEl) {
        const rect = activeEl.getBoundingClientRect();
        const x = Math.round(lastX - rect.left);
        const y = Math.round(lastY - rect.top);
        activeEl.style.setProperty("--glass-x", `${x}px`);
        activeEl.style.setProperty("--glass-y", `${y}px`);
      }
    }

    function handlePointerMove(event: PointerEvent) {
      if (event.pointerType !== "mouse") return;
      lastX = event.clientX;
      lastY = event.clientY;
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    }

    document.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("pointerleave", clearActive, { passive: true });

    return () => {
      document.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("pointerleave", clearActive);
      if (rafId) window.cancelAnimationFrame(rafId);
      clearActive();
    };
  }, []);

  return null;
}
