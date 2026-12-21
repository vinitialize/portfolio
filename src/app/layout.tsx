import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { PORTFOLIO } from "@/data/portfolio";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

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
    var allowed = ['dracula', 'monokai', 'tokyo-night', 'obsidian'];
    var stored = localStorage.getItem('portfolio-theme');
    var theme = allowed.indexOf(stored) !== -1 ? stored : 'dracula';
    document.documentElement.setAttribute('data-theme', theme);
  } catch (e) {
    document.documentElement.setAttribute('data-theme', 'dracula');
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
      data-theme="dracula"
      suppressHydrationWarning
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-screen font-sans antialiased">{children}</body>
    </html>
  );
}
