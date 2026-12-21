import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { PORTFOLIO } from "@/data/portfolio";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${PORTFOLIO.name} — Full-Stack Engineer & AI Product Builder`,
  description:
    "Portfolio of Vinit Bamhane: Full-Stack Engineer and AI Product Builder shipping web products with Next.js, React, FastAPI, PostgreSQL, and LLM/RAG workflows.",
  openGraph: {
    title: `${PORTFOLIO.name} — Full-Stack Engineer & AI Product Builder`,
    description:
      "Full-stack web products, AI/RAG workflows, and reliable data pipelines with Next.js, FastAPI, PostgreSQL, and Python.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${PORTFOLIO.name} — Full-Stack Engineer & AI Product Builder`,
    description:
      "Full-stack web products, AI/RAG workflows, and reliable data pipelines with Next.js, FastAPI, PostgreSQL, and Python.",
  },
};

const themeScript = `
(function() {
  try {
    var stored = localStorage.getItem('theme');
    var prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
    if (stored === 'dark' || (!stored && !prefersLight)) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  } catch (e) {
    document.documentElement.classList.add('dark');
  }
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${jetbrainsMono.variable} dark`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-screen font-sans antialiased">{children}</body>
    </html>
  );
}
