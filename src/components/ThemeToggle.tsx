"use client";

import { Gem, Ghost, MoonStar, Terminal, type LucideIcon } from "lucide-react";
import { useEffect, useState, type MouseEvent } from "react";
import {
  DEFAULT_THEME,
  IDE_THEMES,
  THEME_STORAGE_KEY,
  isThemeId,
  type ThemeId,
} from "@/data/themes";

type ViewTransitionDocument = Document & {
  startViewTransition?: (update: () => void) => { finished: Promise<void> };
};

const THEME_ICONS: Record<ThemeId, LucideIcon> = {
  dracula: Ghost,
  monokai: Terminal,
  "tokyo-night": MoonStar,
  obsidian: Gem,
};

export function ThemeToggle() {
  const [theme, setTheme] = useState<ThemeId>(DEFAULT_THEME);

  useEffect(() => {
    const current = document.documentElement.getAttribute("data-theme");
    if (isThemeId(current)) {
      setTheme(current);
    }
  }, []);

  function cycleRandomTheme(event: MouseEvent<HTMLButtonElement>) {
    const candidates = IDE_THEMES.filter((item) => item.id !== theme);
    const nextOption =
      candidates[Math.floor(Math.random() * candidates.length)] ?? IDE_THEMES[0];
    const next = nextOption.id;

    const applyTheme = () => {
      setTheme(next);
      document.documentElement.setAttribute("data-theme", next);
      try {
        localStorage.setItem(THEME_STORAGE_KEY, next);
      } catch (error) {
        if (process.env.NODE_ENV === "development") {
          console.warn("[ThemeToggle] Failed to persist IDE theme:", error);
        }
      }
    };

    const doc = document as ViewTransitionDocument;
    const prefersReduced =
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;

    if (!doc.startViewTransition || prefersReduced) {
      applyTheme();
      return;
    }

    const root = document.documentElement;
    const x = event.clientX;
    const y = event.clientY;
    const radius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y),
    );

    root.style.setProperty("--vt-x", `${x}px`);
    root.style.setProperty("--vt-y", `${y}px`);
    root.style.setProperty("--vt-r", `${radius}px`);
    root.setAttribute("data-theme-transition", "");

    const transition = doc.startViewTransition(applyTheme);
    const clearTransitionState = () => {
      root.removeAttribute("data-theme-transition");
    };

    transition.finished.then(clearTransitionState, clearTransitionState);
  }

  const activeTheme =
    IDE_THEMES.find((item) => item.id === theme) ?? IDE_THEMES[0];
  const ActiveIcon = THEME_ICONS[theme];
  const label = `Theme: ${activeTheme.label}. Click to switch randomly`;

  return (
    <button
      type="button"
      onClick={cycleRandomTheme}
      aria-label={label}
      title={label}
      className="press-feedback inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--glass-border)] bg-[var(--surface)] text-[var(--accent)] hover:border-[var(--accent)]/60"
    >
      <ActiveIcon aria-hidden="true" className="h-4 w-4" />
    </button>
  );
}
