import { siteBrand, siteURL } from "@/lib/site";
import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  BookOpen,
  Rocket,
  Workflow,
  Zap,
  TrendingUp,
  Shield,
  GitCompare,
  Lightbulb,
  Terminal,
  ExternalLink,
} from "lucide-react";
import { docSections } from "@/lib/doc-navigation";
import { getAllDocs } from "@/lib/markdown";
import { BrandMark } from "@/components/brand/BrandMark";
import { DocsThemeToggle } from "./docs-theme-toggle";


export const metadata: Metadata = {
  title: { absolute: "Claude Cowork Documentation: Setup, Permissions & Examples" },
  description:
    "Complete guide to Claude Cowork, the agentic AI assistant. Learn setup, use cases, productivity tips, security best practices, and how it compares to other AI tools.",
  keywords:
    "Claude Cowork documentation, AI assistant guide, Cowork tutorial, agentic AI help, task automation guide",
  alternates: {
    canonical: `${siteURL}/docs`,
  },
  openGraph: {
    title: "Claude Cowork Documentation",
    description:
      "Complete guide to Claude Cowork, the agentic AI assistant. Learn setup, use cases, productivity tips, and more.",
    type: "website",
    siteName: "Claude Cowork",
    url: `${siteURL}/docs`,
    images: [
      {
        url: `${siteURL}${siteBrand.path}`,
        width: siteBrand.width,
        height: siteBrand.height,
        alt: siteBrand.alt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Claude Cowork Documentation",
    description:
      "Complete guide to Claude Cowork, the agentic AI assistant. Learn setup, use cases, productivity tips, and more.",
    images: [`${siteURL}${siteBrand.path}`],
  },
};

const iconMap: Record<string, React.ReactNode> = {
  "receipt-audit": <BookOpen className="h-5 w-5" />,
  introduction: <BookOpen className="h-5 w-5" />,
  "how-it-works": <Workflow className="h-5 w-5" />,
  setup: <Rocket className="h-5 w-5" />,
  "use-cases": <Zap className="h-5 w-5" />,
  productivity: <TrendingUp className="h-5 w-5" />,
  limitations: <Shield className="h-5 w-5" />,
  comparison: <GitCompare className="h-5 w-5" />,
  future: <Lightbulb className="h-5 w-5" />,
  appendix: <Terminal className="h-5 w-5" />,
};

export default function DocsIndexPage() {
  const allDocs = getAllDocs();

  return (
    <div className="min-h-screen bg-[#faf9f5] text-[#141413] dark:bg-[#141413] dark:text-[#faf9f5]">
      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-[#e8e6dc] bg-[#faf9f5]/92 backdrop-blur-md dark:border-white/10 dark:bg-[#141413]/90">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-3">
            <BrandMark className="h-9 w-9 shrink-0" />
            <div className="hidden sm:block">
              <p className="font-serif text-base font-semibold">Coworks.dev</p>
              <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#141413]/55 dark:text-[#faf9f5]/55">
                Documentation
              </p>
            </div>
          </Link>

          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="hidden items-center gap-1 text-sm font-medium text-[#141413]/70 hover:text-[#141413] dark:text-[#faf9f5]/70 dark:hover:text-[#faf9f5] sm:flex"
            >
              Home <ExternalLink className="h-3 w-3" />
            </Link>
            <Link href="/library" className="text-sm font-medium text-[#141413]/75 hover:text-[#141413] dark:text-[#faf9f5]/75 dark:hover:text-[#faf9f5]">Library</Link>
            <Link href="/videos" className="text-sm font-medium text-[#141413]/75 hover:text-[#141413] dark:text-[#faf9f5]/75 dark:hover:text-[#faf9f5]">Videos</Link>
            <DocsThemeToggle />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="mb-12 text-center">
          <div className="mx-auto mb-5 flex justify-center">
            <BrandMark className="h-14 w-14 shadow-xs" />
          </div>
          <h1 className="mb-4 font-serif text-4xl font-medium tracking-tight">Claude Cowork Documentation and Guides</h1>
          <p className="mx-auto max-w-2xl text-lg text-[#141413]/70 dark:text-[#faf9f5]/70">
            53 practical, ad-free guides covering setup, pricing, Excel &amp; PDF workflows, 70 reviewed MCP connectors, and verifiable sample exercises.
          </p>
        </div>

        {/* Quick Start */}
        <div className="mb-12 rounded-2xl border border-[#c08b2d]/30 bg-gradient-to-br from-[#f7d793]/10 to-[#c08b2d]/10 p-6">
          <h2 className="mb-4 text-xl font-semibold">What are you trying to do?</h2>
          <ul className="grid gap-3 sm:grid-cols-2">
            {[
              { href: "/docs/setup#start", label: "Open Cowork and start a task" },
              { href: "/docs/setup#missing-cowork", label: "Find a missing Cowork tab" },
              { href: "/docs/setup#plans-and-platforms", label: "Check plans and platforms" },
              { href: "/docs/setup#local-files", label: "Connect or troubleshoot local files" },
              { href: "/docs/receipt-audit", label: "Try a receipt audit with sample files" },
              { href: "/docs/comparison", label: "Compare Cowork with other tools" },
              { href: "/docs/templates", label: "Search and copy workflow prompts" },
              { href: "/docs/plugins-and-connectors", label: "Set up plugins, skills, and connectors" },
              { href: "/docs/scheduled-tasks", label: "Schedule a recurring task" },
              { href: "/docs/plans-and-pricing", label: "Check Cowork plans and pricing" },
              { href: "/docs/file-organization", label: "Organize files with a dry run" },
              { href: "/docs/workspace-instructions", label: "Set up reusable workspace instructions" },
            ].map(({ href, label }) => (
              <li key={href}>
                <Link href={href} className="block rounded-xl bg-white/50 p-3 text-sm font-medium underline-offset-4 hover:underline dark:bg-white/5">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label="Guide topics" className="mb-8 flex flex-wrap gap-4">
          {docSections.map((section) => (
            <a key={section.id} href={`#${section.id}`} className="text-sm underline underline-offset-4">{section.label}</a>
          ))}
        </nav>
        {docSections.map((section) => (
          <section key={section.id} id={section.id} className="mb-10 scroll-mt-24">
            <h2 className="mb-4 text-2xl font-semibold">{section.label}</h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {section.slugs.map((slug) => {
                const doc = allDocs.find((entry) => entry.slug === slug);
                return doc && (
                  <Link key={slug} href={`/docs/${slug}`}
                    className="flex items-start gap-3 rounded-2xl border border-black/10 bg-white/50 p-4 hover:border-[#c08b2d] dark:border-white/10 dark:bg-white/5">
                    <span className="mt-1 text-[#c08b2d]">{iconMap[slug] || <BookOpen className="h-5 w-5" />}</span>
                    <div>
                      <h3 className="font-semibold">{doc.title}</h3>
                      <p className="mt-1 text-sm text-black/70 dark:text-white/70">{doc.description}</p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>
        ))}
      </main>
    </div>
  );
}
