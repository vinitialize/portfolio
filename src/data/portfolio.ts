export type ProjectCategory = "Full-Stack & AI";

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  summary: string;
  highlights: string[];
  category: ProjectCategory;
  tags: string[];
  repoUrl?: string;
  liveUrl?: string;
  year: string;
  featured?: boolean;
}

export interface ExperienceItem {
  role: string;
  type: string;
  company: string;
  period: string;
  location: string;
  bullets: string[];
  skills: string[];
}

export interface MetricItem {
  value: string;
  label: string;
}

export interface SkillGroup {
  title: string;
  items: string[];
}

export const PORTFOLIO = {
  name: "Vinit Bamhane",
  handle: "vinitialize",
  domain: "vinit.is-a.dev",
  location: "Mumbai, India",
  role: "Full-Stack Engineer | AI Product Builder",
  headline: "Full-stack engineer turning ideas into shipped web & AI products.",
  intro:
    "I build full-stack applications and AI workflows with Next.js, React, FastAPI, and PostgreSQL — prototyping fast with AI-assisted tooling and shipping with CI/CD, Pytest, and Playwright.",
  metrics: [
    { value: "40%", label: "Less manual effort across 4 client projects" },
    { value: "65%", label: "Lift in data quality & accuracy on AWS pipelines" },
    { value: "70%", label: "Drop in ML false positives via dataset QA" },
    { value: "100+", label: "Visitors using GafferDiff in production" },
  ] satisfies MetricItem[],
  socials: {
    github: "https://github.com/vinitialize",
    email: "vinitbamhane@outlook.com",
    // Add your LinkedIn/X profile URLs anytime:
    linkedin: "",
    x: "",
  },
  experience: [
    {
      role: "Freelance AI Engineer",
      type: "Freelance",
      company: "Self-Employed",
      period: "2023 – Present",
      location: "Remote, Mumbai",
      bullets: [
        "Built and shipped full-stack MVPs and internal tools with Next.js, FastAPI, and PostgreSQL, taking ideas from prompt to production deployment.",
        "Developed RAG and agentic LLM workflows in Python, integrating retrieval, prompt engineering, and external APIs into user-facing features.",
        "Automated recurring workflows and internal tools, reducing manual effort by 40% across 4 client projects.",
        "Owned end-to-end delivery using AI-assisted development (Cursor, Claude Code, OpenCode), with CI/CD and Pytest/Playwright coverage.",
      ],
      skills: ["Python", "FastAPI", "Next.js", "PostgreSQL", "LLMs / RAG", "AI Agents"],
    },
    {
      role: "Data Analyst",
      type: "Full-time",
      company: "Drishti Works",
      period: "Jan 2022 – Feb 2023",
      location: "On-site, Mumbai",
      bullets: [
        "Built Python analysis workflows over AWS Kinesis and S3 using Docker and AWS CLI, improving data quality and accuracy by 65%.",
        "Partnered with the ML team to curate object-detection and image-segmentation datasets, reducing false positives by 70% through systematic annotation and QA.",
        "Automated recurring data management pipelines, reducing manual processing effort and error rates across client reporting workflows.",
        "Delivered custom client reports that surfaced operational inefficiencies and supported monthly cost savings.",
      ],
      skills: ["Python", "Docker", "SQL", "ETL", "AWS Kinesis", "Amazon S3"],
    },
  ] satisfies ExperienceItem[],
  projects: [
    {
      id: "gafferdiff",
      title: "GafferDiff",
      subtitle: "Solo Developer / Production Web App",
      summary:
        "Full-stack TypeScript Fantasy Premier League mini-league comparator built with Next.js and FastAPI, deployed across two Vercel projects with automated CI and used by 100+ visitors.",
      highlights: [
        "Resilient FPL data-ingestion layer with caching, retries, and stale-fallback handling backed by Redis for durable state.",
        "Device keys and WebAuthn passkeys securing user state with server-side write validation and local offline mirroring.",
        "Responsive Tailwind CSS dashboard featuring drag-and-drop grids, 4x share cards, Web Push alerts, and an Android TWA.",
      ],
      category: "Full-Stack & AI",
      tags: ["Next.js", "TypeScript", "FastAPI", "Python", "Redis", "Grafana", "Prometheus", "Tailwind CSS"],
      liveUrl: "https://gafferdiff.app",
      year: "2026",
      featured: true,
    },
    {
      id: "setukavach",
      title: "SetuKavach",
      subtitle: "Solo Developer / DPDP Gateway & AI Ops Console",
      summary:
        "Privacy gateway and multi-tenant B2B fintech/D2C ops agent monorepo that hides Indian customer PII from AI models, pauses risky support actions for manager approval, and verifies safety checks in plain English.",
      highlights: [
        "OpenAI-compatible FastAPI proxy detecting Verhoeff-validated Aadhaar, PAN, UPI VPAs, +91 phones, Devanagari digits, Hinglish & OCR text with an AES-256-GCM Redis vault, SSE token buffering, and prompt-injection blocking.",
        "Multi-tenant LangGraph ops agent with interrupt() human-in-the-loop checkpoints, MCP endpoint (/mcp), RBAC policy enforcement, pgvector policy RAG, and Supabase Postgres FORCE ROW LEVEL SECURITY.",
        "Zero-key deterministic CI scorecard enforcing 9 release gates (0.0% structured PII leak rate, ≥95% Hinglish/OCR recall, 0 cross-tenant RLS leaks, 100% HITL compliance, <150 ms p95 latency) with metadata-only audit logs.",
      ],
      category: "Full-Stack & AI",
      tags: ["Next.js", "TypeScript", "FastAPI", "LangGraph", "MCP", "Redis", "Supabase", "pgvector", "Docker"],
      liveUrl: "https://setukavach.vercel.app",
      repoUrl: "https://github.com/vinprj/setukavach",
      year: "2026",
      featured: true,
    },
    {
      id: "mandiparchi",
      title: "MandiParchi",
      subtitle: "Solo Developer / Daily Market Data Pipeline",
      summary:
        "Plain-English daily data slips (parchi) for 913 Indian crop markets — flagging missing crops, late uploads, silent price revisions, unrecognized commodity names, and suspicious prices with WhatsApp-ready shareable receipts.",
      highlights: [
        "Immutable dated JSONL ingestion pipeline (httpx, tenacity, Pydantic v2) stored in Cloudflare R2 so price anomalies are preserved for reporting instead of silently dropped.",
        "DuckDB plain-SQL transforms and Parquet outputs that detect silent price revisions by diffing earlier vs. later raw batches for the same arrival date.",
        "Static Jinja2 site with vanilla JS typeahead (mandis.json) and 1200×630 Pillow Open Graph receipt cards under 100 KB of HTML/CSS/JS, automated via GitHub Actions cron and Healthchecks.io.",
      ],
      category: "Full-Stack & AI",
      tags: ["Python", "DuckDB", "Parquet", "Cloudflare R2", "Pydantic", "Jinja2", "GitHub Actions"],
      liveUrl: "https://mandiparchi.vercel.app",
      year: "2026",
    },
    {
      id: "swarajya-trails",
      title: "Swarajya Trails",
      subtitle: "vinitialize/swarajya-trails-app",
      summary:
        "React and TypeScript trekking itinerary generator for Maharashtra's historical forts, powered by Google Gemini AI with weather forecasts, interactive maps, and secret-managed cloud deployment.",
      highlights: [
        "AI-assisted custom trip planning with region, difficulty, and trail filters.",
        "Real-time weather integration, Google Maps support, Docker/nginx, Firebase, and Cloud Run setup.",
      ],
      category: "Full-Stack & AI",
      tags: ["TypeScript", "React 19", "Vite", "Gemini AI", "Firebase", "Cloud Run"],
      repoUrl: "https://github.com/vinitialize/swarajya-trails-app",
      year: "2026",
    },
  ] satisfies Project[],
  skillGroups: [
    {
      title: "Programming Languages",
      items: ["Python", "TypeScript", "SQL", "JavaScript"],
    },
    {
      title: "Frontend",
      items: ["Next.js", "React", "Tailwind CSS"],
    },
    {
      title: "Backend & APIs",
      items: ["FastAPI", "Django", "WebAuthn", "JWT", "Stripe", "LLM APIs", "MCP"],
    },
    {
      title: "AI & Data",
      items: ["PostgreSQL", "pgvector", "Redis", "SQLite", "Supabase", "Pandas", "RAGAS", "Celery"],
    },
    {
      title: "DevOps & Testing",
      items: ["Docker", "Kubernetes", "AWS", "Vercel", "Git", "GitHub Actions", "Pytest", "Playwright"],
    },
    {
      title: "AI Tooling",
      items: [
        "AI-Assisted Development",
        "Vibe Coding",
        "Prompt Engineering",
        "Cursor",
        "Claude Code",
        "OpenCode",
        "ChatGPT/Codex",
        "Antigravity",
        "Windsurf",
        "GitHub Copilot",
        "Gemini CLI",
      ],
    },
  ] satisfies SkillGroup[],
} as const;
