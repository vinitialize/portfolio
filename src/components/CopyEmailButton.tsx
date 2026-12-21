"use client";

import { Check, Copy, Mail } from "lucide-react";
import { useEffect, useRef, useState } from "react";

interface CopyEmailButtonProps {
  email: string;
}

export function CopyEmailButton({ email }: CopyEmailButtonProps) {
  const [status, setStatus] = useState<"idle" | "copied" | "error">("idle");
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  async function handleCopy() {
    try {
      if (!navigator.clipboard) {
        throw new Error("Clipboard API unavailable");
      }
      await navigator.clipboard.writeText(email);
      setStatus("copied");
    } catch (error) {
      if (process.env.NODE_ENV === "development") {
        console.error("[CopyEmailButton] Clipboard copy failed:", error);
      }
      setStatus("error");
    }

    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      setStatus("idle");
    }, 2200);
  }

  return (
    <div className="group inline-flex h-11 items-stretch overflow-hidden rounded-lg bg-[var(--accent)] text-sm font-medium text-[var(--accent-contrast)] transition-[box-shadow,opacity] duration-200">
      <a
        href={`mailto:${email}`}
        aria-label="Email me"
        className="press-feedback inline-flex items-center px-3.5 hover:opacity-90"
      >
        <Mail aria-hidden="true" className="h-4 w-4 shrink-0" />
        <span className="max-w-0 overflow-hidden whitespace-nowrap opacity-0 transition-[max-width,opacity,margin] duration-300 ease-[var(--ease-out)] group-hover:ml-2 group-hover:max-w-24 group-hover:opacity-100 group-focus-within:ml-2 group-focus-within:max-w-24 group-focus-within:opacity-100">
          Email me
        </span>
      </a>
      <button
        type="button"
        onClick={handleCopy}
        aria-label={
          status === "copied"
            ? "Email address copied"
            : status === "error"
              ? "Failed to copy email address"
              : "Copy email address"
        }
        title={
          status === "copied"
            ? "Copied!"
            : status === "error"
              ? "Copy failed"
              : "Copy email address"
        }
        className="press-feedback inline-flex max-w-0 items-center justify-center overflow-hidden border-l border-[var(--accent-contrast)]/0 px-0 opacity-0 transition-[max-width,opacity,padding,border-color] duration-300 ease-[var(--ease-out)] hover:opacity-90 group-hover:max-w-12 group-hover:border-[var(--accent-contrast)]/20 group-hover:px-3 group-hover:opacity-100 group-focus-within:max-w-12 group-focus-within:border-[var(--accent-contrast)]/20 group-focus-within:px-3 group-focus-within:opacity-100"
      >
        {status === "copied" ? (
          <Check aria-hidden="true" className="h-4 w-4 shrink-0" />
        ) : (
          <Copy aria-hidden="true" className="h-4 w-4 shrink-0" />
        )}
      </button>
      <span className="sr-only" aria-live="polite">
        {status === "copied"
          ? "Email address copied to clipboard"
          : status === "error"
            ? "Failed to copy email address"
            : ""}
      </span>
    </div>
  );
}
