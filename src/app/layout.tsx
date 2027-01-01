import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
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
  metadataBase: new URL("https://vinit.is-a.dev"),
  title: "Vinit - Full Stack Engineer & AI Product Builder",
  description:
    "Portfolio of Vinit Bamhane: Full-Stack Engineer and AI Product Builder shipping production web apps, privacy-first AI systems, and automated data pipelines (GafferDiff, SetuKavach, MandiParchi).",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Vinit - Full Stack Engineer & AI Product Builder",
    description:
      "Production web apps, privacy-first AI systems, and automated data pipelines built with Next.js, FastAPI, LangGraph, DuckDB, and PostgreSQL.",
    url: "https://vinit.is-a.dev",
    siteName: "Vinit Bamhane",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Vinit - Full Stack Engineer & AI Product Builder",
    description:
      "Production web apps, privacy-first AI systems, and automated data pipelines built with Next.js, FastAPI, LangGraph, DuckDB, and PostgreSQL.",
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
