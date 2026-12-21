export type ProjectCategory =
  | "All"
  | "Full-Stack & AI"
  | "Data & Python"
  | "DevOps & Linux";

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  summary: string;
  highlights: string[];
  category: Exclude<ProjectCategory, "All">;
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
      location: "Remote · Mumbai",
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
      location: "On-site · Mumbai",
      bullets: [
        "Built Python analysis workflows over AWS Kinesis and S3 using Docker and AWS CLI, improving data quality and accuracy by 65%.",
        "Partnered with the ML team to curate object-detection and image-segmentation datasets, reducing false positives by 70% through systematic annotation and QA.",
        "Automated recurring data management pipelines, reducing manual processing effort and error rates across client reporting workflows.",
        "Delivered custom client reports that surfaced operational inefficiencies and supported monthly cost savings.",
      ],
      skills: ["Python", "Docker", "SQL", "ETL", "AWS Kinesis", "Amazon S3"],
    },
  ] satisfies ExperienceItem[],
  education: {
    school: "B.K. Birla College, Mumbai University",
    location: "Kalyan",
    degree: "Bachelor of Science, Information Technology",
    period: "2017 – 2019",
  },
  projects: [
    {
      id: "gafferdiff",
      title: "GafferDiff",
      subtitle: "Solo Developer · Production Web App",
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
    {
      id: "zenas-web-catalog",
      title: "Zena's Web Catalog",
      subtitle: "vinitialize/zenas_web_Catalog",
      summary:
        "Interactive Streamlit catalog powered by live Snowflake SQL queries and Pandas, enabling dynamic style selection and real-time product detail lookups.",
      highlights: [
        "Direct Snowflake connector integration using Streamlit secrets.",
        "Dynamic SQL-backed filters and Pandas DataFrame shaping.",
      ],
      category: "Data & Python",
      tags: ["Python", "Streamlit", "Snowflake", "SQL", "Pandas"],
      repoUrl: "https://github.com/vinitialize/zenas_web_Catalog",
      year: "2023",
    },
    {
      id: "first-streamlit-app",
      title: "Fruit Smoothie & API Explorer",
      subtitle: "vinitialize/first_streamlit_App",
      summary:
        "Data exploration app combining S3-hosted CSV datasets, live Fruityvice REST API normalization, and Snowflake connectivity inside a Streamlit interface.",
      highlights: [
        "Multi-select filtering over nutritional CSV datasets in Pandas.",
        "JSON normalization of live REST API responses with error handling.",
      ],
      category: "Data & Python",
      tags: ["Python", "Streamlit", "Pandas", "REST API", "Snowflake"],
      repoUrl: "https://github.com/vinitialize/first_streamlit_App",
      year: "2023",
    },
    {
      id: "basicdockerfile",
      title: "Docker Hello Captain",
      subtitle: "vinitialize/basicdockerfile",
      summary:
        "Minimal containerization project built on Alpine Linux demonstrating lean image creation and parameterized greeting builds with Docker.",
      highlights: [
        "Lightweight Alpine base image for a small security footprint.",
        "Default and customizable build variants documented step by step.",
      ],
      category: "DevOps & Linux",
      tags: ["Docker", "Alpine Linux", "Containers"],
      repoUrl: "https://github.com/vinitialize/basicdockerfile",
      year: "2024",
    },
    {
      id: "sysmdservice",
      title: "Dummy Systemd Service",
      subtitle: "vinitialize/sysmdservice",
      summary:
        "Hands-on Linux service unit and shell script demonstrating how to configure, enable, monitor, and auto-restart background jobs using systemd.",
      highlights: [
        "Unit file structure with network ordering and restart policy.",
        "Practical reference for systemctl lifecycle and log monitoring.",
      ],
      category: "DevOps & Linux",
      tags: ["Linux", "systemd", "Bash"],
      repoUrl: "https://github.com/vinitialize/sysmdservice",
      year: "2024",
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
      ],
    },
  ] satisfies SkillGroup[],
} as const;

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  "All",
  "Full-Stack & AI",
  "Data & Python",
  "DevOps & Linux",
];
