"use client";

import { Briefcase, Code2, FolderGit2, Mail, Menu, X, type LucideIcon } from "lucide-react";
import { useEffect, useState } from "react";
import { PORTFOLIO } from "@/data/portfolio";
import { ThemeToggle } from "./ThemeToggle";

const NAV_ITEMS: { label: string; href: string; icon: LucideIcon }[] = [
  { label: "Experience", href: "#experience", icon: Briefcase },
  { label: "Projects", href: "#projects", icon: FolderGit2 },
  { label: "Skills", href: "#skills", icon: Code2 },
  { label: "Contact", href: "#contact", icon: Mail },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open]);

  return (
    <header className="vt-persistent-nav glass-nav sticky top-0 z-40 border-b border-[var(--glass-border)]">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <a
          href="#top"
          className="press-feedback inline-flex items-center rounded-sm font-mono text-sm font-medium tracking-[-0.02em] text-[var(--text)] transition-colors duration-150 hover:text-[var(--accent)]"
        >
          <span aria-hidden="true" className="mr-1.5 text-[var(--accent)]">
            $
          </span>
          {PORTFOLIO.handle}
          <span aria-hidden="true" className="brand-caret ml-1" />
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-7 md:flex">
          {NAV_ITEMS.map((item, index) => {
            const Icon = item.icon;
            return (
              <a
                key={item.href}
                href={item.href}
                className="inline-flex items-center gap-1.5 rounded-sm text-sm text-[var(--text-muted)] underline-offset-4 transition-colors duration-150 hover:text-[var(--text)] hover:underline"
              >
                <Icon
                  aria-hidden="true"
                  style={{ animationDelay: `${index * 55}ms` }}
                  className="nav-link-icon nav-icon-enter h-3.5 w-3.5 shrink-0"
                />
                {item.label}
              </a>
            );
          })}
          <ThemeToggle />
        </nav>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-nav"
            className="press-feedback inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] hover:border-[var(--accent)]/60 hover:text-[var(--text)]"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="border-t border-[var(--border)] bg-[var(--surface)] px-6 py-4 md:hidden"
        >
          <ul className="flex flex-col gap-1.5">
            {NAV_ITEMS.map((item, index) => {
              const Icon = item.icon;
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="inline-flex items-center gap-2 rounded-md px-3 py-2 text-sm text-[var(--text-muted)] transition-colors duration-150 hover:bg-[var(--surface-muted)] hover:text-[var(--text)]"
                  >
                    <Icon
                      aria-hidden="true"
                      style={{ animationDelay: `${index * 55}ms` }}
                      className="nav-link-icon nav-icon-enter h-4 w-4 shrink-0"
                    />
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
