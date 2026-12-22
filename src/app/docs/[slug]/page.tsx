import { getEditorialReview } from "@/lib/editorial-sources";
import { DocIllustration } from "../doc-illustration";
import { getDocIllustration } from "@/lib/doc-illustrations";
import { docSections } from "@/lib/doc-navigation";
import { videoGuides, videoPath } from "@/lib/videos";
import { siteBrand, siteURL } from "@/lib/site";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  BookOpen,
  ChevronRight,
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
import { getDocBySlug, getAllDocs, getDocSlugs } from "@/lib/markdown";
import { BrandMark } from "@/components/brand/BrandMark";
import { ThemeToggle } from "./theme-toggle";
import { MobileSidebar } from "./mobile-sidebar";
import { BreadcrumbJsonLd, ArticleJsonLd, FAQJsonLd } from "@/components/seo/JsonLd";

const docFaqMap: Record<string, { question: string; answer: string }[]> = {
  introduction: [
    {
      question: "What is Claude Cowork?",
      answer:
        "Claude Cowork is Anthropic's multi-step task mode in Claude that turns a written brief and approved local files or workplace connectors into finished deliverables such as spreadsheets, reports, slide decks, or file organization plans.",
    },
    {
      question: "How is Claude Cowork different from Claude Chat and Claude Code?",
      answer:
        "Claude Chat handles quick single-turn questions and drafts; Claude Cowork executes multi-step knowledge work across local folders and workplace apps; Claude Code is built for software engineering inside git repositories and terminals.",
    },
  ],
  "plans-and-pricing": [
    {
      question: "Is Claude Cowork free?",
      answer:
        "No. Anthropic lists Claude Cowork for eligible paid Claude plans (Pro, Max, Team, and Enterprise), while Claude Free covers standard chat and tools. Availability also depends on device and workspace settings.",
    },
    {
      question: "Which Claude plan do I need for Cowork?",
      answer:
        "Start by checking whether your tasks need cloud web access, local folder access in Claude Desktop, or organization connectors. Compare Pro, Max, Team, and Enterprise entitlements on Anthropic's official pricing page before subscribing.",
    },
    {
      question: "Is Coworks.dev affiliated with Anthropic or paid?",
      answer:
        "Coworks.dev is an independent, free public guide and resource hub. Subscribing to Claude itself is handled separately by Anthropic.",
    },
  ],
  setup: [
    {
      question: "How do I open Claude Cowork?",
      answer:
        "Sign in to Claude with an eligible paid plan and start a Cowork task from the task selector or unified chat box. Install and open Claude Desktop if your workflow needs access to local folders or computer use.",
    },
    {
      question: "Why is the Claude Cowork tab missing?",
      answer:
        "You may be on the unified Claude interface where Cowork runs directly inside a normal conversation, signed into an account without an eligible paid plan, using an outdated Claude Desktop version, or in a work workspace where an admin has not enabled Cowork.",
    },
    {
      question: "How do I connect local files to Claude Cowork?",
      answer:
        "Create a dedicated folder with copies of your source files, connect that folder from a Claude Desktop session, and approve the requested folder permissions before running a small test brief.",
    },
  ],
  "cowork-vs-claude-code": [
    {
      question: "Should I use Claude Cowork or Claude Code?",
      answer:
        "Choose by your verification loop: use Claude Cowork for office documents, spreadsheets, workplace connectors, and human-reviewed deliverables; use Claude Code for codebases verified with git diffs, compilers, and automated tests.",
    },
    {
      question: "Can I use Claude Cowork and Claude Code together?",
      answer:
        "Yes. Many teams use Claude Cowork to synthesize business context from Drive, Gmail, Slack, and PDFs into a structured brief or CSV, then hand that verified artifact to Claude Code to build scripts or applications.",
    },
  ],
  "download-and-platforms": [
    {
      question: "Is there a separate Claude Cowork download for Windows or Mac?",
      answer:
        "No. Claude Cowork is built into the official Claude Desktop app (for macOS and Windows) as well as Claude web and mobile where enabled for eligible paid plans. Download Claude Desktop only from claude.com/download.",
    },
    {
      question: "Why can't Claude Cowork read files inside OneDrive or iCloud folders?",
      answer:
        "Cloud-synced folders often store online-only placeholder stubs rather than local bytes on disk. Copy your task inputs into a plain local staging folder or mark the folder to always keep files on device.",
    },
  ],
  "cowork-vs-automation-tools": [
    {
      question: "Does Claude Cowork replace Make, n8n, or Zapier?",
      answer:
        "No. Make, n8n, and Zapier remain faster, cheaper, and more predictable for high-volume deterministic API triggers. Claude Cowork excels at messy, judgment-heavy document and synthesis work; pairing them in a hybrid workflow works best.",
    },
  ],
  "security-and-enterprise": [
    {
      question: "Is Claude Cowork safe to use with company files?",
      answer:
        "Treat Cowork with least-privilege controls: isolate inputs in a dedicated staging copy folder, test connectors in read-only mode first, require approval before writes or sends, and confirm your Team or Enterprise plan's data terms with IT.",
    },
  ],
  "usage-limits": [
    {
      question: "Why does Claude Cowork hit usage limits faster than Claude Chat?",
      answer:
        "Each Cowork run performs multiple autonomous planning, file-reading, and connector steps that accumulate context tokens. Staging only needed files, testing on 3-5 samples first, and starting fresh sessions per deliverable significantly reduces token burn.",
    },
  ],
  "mcp-servers-guide": [
    {
      question: "How many MCP servers should I connect to Claude Cowork at once?",
      answer:
        "Keep at most 2 to 3 relevant MCP servers active per workflow. Enabling too many connectors adds tool schema overhead, lowers tool-selection precision, and widens permission blast radius.",
    },
  ],
  comparison: [
    {
      question: "How does Claude Cowork compare to ChatGPT, Copilot, and Gemini?",
      answer:
        "Claude Cowork focuses on multi-step deliverables across local desktop folders and MCP-connected apps with explicit approval checkpoints. Microsoft 365 Copilot is strongest inside native Microsoft 365 files, Gemini fits Google Workspace, and ChatGPT fits general web and uploaded-file workflows.",
    },
    {
      question: "How can I benchmark Claude Cowork against alternatives?",
      answer:
        "Run the same sample receipt-audit inputs and prompt across each tool, then score unique rows, duplicate detection, missing-value handling, source preservation, and manual cleanup time.",
    },
  ],
};


interface PageProps {
  params: Promise<{ slug: string }>;
}

const iconMap: Record<string, React.ReactNode> = {
  introduction: <BookOpen className="h-4 w-4" />,
  "how-it-works": <Workflow className="h-4 w-4" />,
  setup: <Rocket className="h-4 w-4" />,
  "use-cases": <Zap className="h-4 w-4" />,
  productivity: <TrendingUp className="h-4 w-4" />,
  limitations: <Shield className="h-4 w-4" />,
  comparison: <GitCompare className="h-4 w-4" />,
  future: <Lightbulb className="h-4 w-4" />,
  appendix: <Terminal className="h-4 w-4" />,
};

export async function generateStaticParams() {
  const slugs = getDocSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const doc = await getDocBySlug(slug);

  if (!doc) {
    return {
      title: "Not Found | Claude Cowork Documentation",
    };
  }

  const pageUrl = `${siteURL}/docs/${slug}`;
  const illustration = getDocIllustration(slug);
  const shareImage = illustration
    ? { ...illustration, url: `${siteURL}${illustration.url}` }
    : { url: `${siteURL}${siteBrand.path}`, width: siteBrand.width, height: siteBrand.height, alt: siteBrand.alt };

  return {
    title: { absolute: doc.title },
    description: doc.description,
    keywords: doc.keywords.join(", "),
    alternates: {
      canonical: pageUrl,
    },
    openGraph: {
      title: doc.title,
      description: doc.description,
      type: "article",
      siteName: "Claude Cowork",
      url: pageUrl,
      images: [shareImage],
    },
    twitter: {
      card: "summary_large_image",
      title: doc.title,
      description: doc.description,
      images: [shareImage],
    },
  };
}

export default async function DocPage({ params }: PageProps) {
  const { slug } = await params;
  const doc = await getDocBySlug(slug);

  if (!doc) {
    notFound();
  }

  const illustration = getDocIllustration(slug);
  const review = getEditorialReview(slug);
  const relatedVideos = videoGuides.filter((video) => video.docs.some((entry) => entry.href === `/docs/${slug}`));
  const allDocs = getAllDocs();
  const currentIndex = allDocs.findIndex((d) => d.slug === slug);
  const prevDoc = currentIndex > 0 ? allDocs[currentIndex - 1] : null;
  const nextDoc = currentIndex < allDocs.length - 1 ? allDocs[currentIndex + 1] : null;

  const section = docSections.find(({ slugs }) => slugs.some((entry) => entry === slug));
  const relatedDocs = section?.slugs.filter((entry) => entry !== slug).flatMap((entry) => allDocs.filter((candidate) => candidate.slug === entry)) ?? [];

  const breadcrumbItems = [
    { name: "Home", url: siteURL },
    { name: "Documentation", url: `${siteURL}/docs` },
    { name: doc.title, url: `${siteURL}/docs/${slug}` },
  ];

  const faqItems = docFaqMap[slug];

  return (
    <>
      <BreadcrumbJsonLd items={breadcrumbItems} />
      <ArticleJsonLd
        title={doc.title}
        description={doc.description}
        citations={review?.sources.map(({ url }) => url)}
        dateModified={review?.checkedOn}
        image={illustration ? `${siteURL}${illustration.url}` : undefined}
        url={`${siteURL}/docs/${slug}`}
      />
      {faqItems && <FAQJsonLd items={faqItems} />}
      <div className="min-h-screen bg-[#faf9f5] text-[#141413] dark:bg-[#141413] dark:text-[#faf9f5]">
      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-[#e8e6dc] bg-[#faf9f5]/92 backdrop-blur-md dark:border-white/10 dark:bg-[#141413]/90">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <MobileSidebar docs={allDocs} currentSlug={slug} />
            <Link href="/" className="flex items-center gap-3">
              <BrandMark className="h-9 w-9 shrink-0" />
              <div className="hidden sm:block">
                <p className="font-serif text-base font-semibold">Coworks.dev</p>
                <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#141413]/55 dark:text-[#faf9f5]/55">
                  Documentation
                </p>
              </div>
            </Link>
          </div>

          <div className="flex items-center gap-4">
            <Link
              href="/docs"
              className="hidden items-center gap-1 text-sm font-medium text-[#141413]/70 hover:text-[#141413] dark:text-[#faf9f5]/70 dark:hover:text-[#faf9f5] sm:flex"
            >
              All Docs <ExternalLink className="h-3 w-3" />
            </Link>
            <Link
              href="/library"
              className="hidden text-sm font-medium text-[#141413]/70 hover:text-[#141413] dark:text-[#faf9f5]/70 dark:hover:text-[#faf9f5] sm:inline"
            >
              Library
            </Link>
            <Link
              href="/videos"
              className="hidden text-sm font-medium text-[#141413]/70 hover:text-[#141413] dark:text-[#faf9f5]/70 dark:hover:text-[#faf9f5] sm:inline"
            >
              Videos
            </Link>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl lg:flex">
        {/* Sidebar */}
        <aside className="hidden w-72 shrink-0 border-r border-[#e8e6dc] bg-white/75 dark:border-white/10 dark:bg-[#191816] lg:block">
          <nav className="sticky top-16 max-h-[calc(100dvh-4rem)] space-y-1 overflow-y-auto p-4">
            <p className="mb-3 px-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#141413]/50 dark:text-[#faf9f5]/50">
              Claude Cowork Guides ({allDocs.length})
            </p>
            {allDocs.map((docItem) => (
              <Link
                key={docItem.slug}
                href={`/docs/${docItem.slug}`}
                className={`flex w-full flex-col items-start rounded-xl px-3 py-2 text-left transition ${
                  slug === docItem.slug
                    ? "bg-[#d97757]/12 text-[#a84927] dark:bg-[#d97757]/18 dark:text-[#f0a58b]"
                    : "text-[#141413]/75 hover:bg-[#e8e6dc]/50 dark:text-[#faf9f5]/75 dark:hover:bg-white/5"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  {iconMap[docItem.slug] || <BookOpen className="h-4 w-4 shrink-0" />}
                  <span className="text-sm font-medium leading-snug">{docItem.title}</span>
                </div>
              </Link>
            ))}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="min-w-0 flex-1 px-4 py-10 sm:px-6 lg:px-12 lg:py-14">
          <div className="mx-auto max-w-3xl">
            <div className="mb-8">
              <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#c15f3c] dark:text-[#d97757]">
                Guide {doc.order} of {allDocs.length}
              </p>
              <h1 className="font-serif text-3xl font-medium tracking-tight text-[#141413] sm:text-4xl dark:text-[#faf9f5]">
                {doc.title}
              </h1>
            </div>

            <section className="mb-8 rounded-2xl border border-[#e8e6dc] border-l-4 border-l-[#d97757] bg-white p-5 shadow-2xs dark:border-white/10 dark:border-l-[#d97757] dark:bg-[#1c1b19]" aria-labelledby="quick-answer">
              <h2 id="quick-answer" className="text-xs font-semibold uppercase tracking-[0.16em] text-[#c15f3c] dark:text-[#d97757]">
                {slug === "plans-and-pricing" ? "Is Claude Cowork free?" :
                  slug === "setup" ? "How do I open Claude Cowork?" :
                  slug === "introduction" ? "What does Claude Cowork do?" : "Quick answer"}
              </h2>
              <p className="mt-2 text-base leading-relaxed text-[#141413]/85 dark:text-[#faf9f5]/85">{doc.answer}</p>
              {review && (
                <div className="mt-4 border-t border-[#e8e6dc] pt-3 text-xs text-[#141413]/65 dark:border-white/10 dark:text-[#faf9f5]/65">
                  <p>Official sources checked: <time dateTime={review.checkedOn}>{review.checkedOn}</time></p>
                  <ul className="mt-1 space-y-1">
                    {review.sources.map(({ label, url }) => (
                      <li key={url}><a href={url} className="underline underline-offset-4 hover:text-[#c15f3c] dark:hover:text-[#d97757]">{label}</a></li>
                    ))}
                  </ul>
                </div>
              )}
              <p className="mt-3 text-xs"><a href={`/knowledge/${slug}.md`} rel="nofollow" className="text-[#141413]/60 underline underline-offset-4 hover:text-[#c15f3c] dark:text-[#faf9f5]/60 dark:hover:text-[#d97757]">Read this guide as Markdown</a></p>
            </section>
            <DocIllustration slug={slug} />

            {/* Markdown Content */}
            <article
              className="prose prose-lg max-w-none dark:prose-invert prose-headings:font-semibold prose-h2:mt-8 prose-h2:border-b prose-h2:border-black/10 prose-h2:pb-2 prose-h3:mt-6 prose-a:text-[#c08b2d] prose-code:rounded prose-code:bg-black/5 prose-code:px-1.5 prose-code:py-0.5 prose-code:text-sm prose-code:before:content-none prose-code:after:content-none prose-pre:bg-black/5 prose-table:border-collapse prose-th:border prose-th:border-black/10 prose-th:bg-black/5 prose-th:p-2 prose-td:border prose-td:border-black/10 prose-td:p-2 dark:prose-h2:border-white/10 dark:prose-code:bg-white/10 dark:prose-pre:bg-white/5 dark:prose-th:border-white/10 dark:prose-th:bg-white/5 dark:prose-td:border-white/10"
              dangerouslySetInnerHTML={{ __html: doc.htmlContent }}
            />
            {relatedVideos.length > 0 && (
              <nav aria-label="Related videos" className="mt-8 rounded-2xl border border-current/15 p-5">
                <h2 className="font-semibold">Watch a walkthrough</h2>
                <ul className="mt-3 space-y-2 text-sm">
                  {relatedVideos.map((video) => (
                    <li key={video.slug}><Link href={videoPath(video)} className="underline underline-offset-4">{video.title}</Link></li>
                  ))}
                </ul>
              </nav>
            )}
            {relatedDocs.length > 0 && (
              <nav aria-label="Related guides" className="mt-8 rounded-2xl border border-current/15 p-5">
                <h2 className="font-semibold">{section?.label}</h2>
                <ul className="mt-3 space-y-2 text-sm">
                  {relatedDocs.map((entry) => (
                    <li key={entry.slug}>
                      <Link href={`/docs/${entry.slug}`} className="underline underline-offset-4">{entry.title}</Link>
                    </li>
                  ))}
                </ul>
              </nav>
            )}


            {/* Navigation */}
            <div className="mt-12 flex items-center justify-between border-t border-black/10 pt-6 dark:border-white/10">
              {prevDoc && (
                <Link
                  href={`/docs/${prevDoc.slug}`}
                  className="flex items-center gap-2 text-sm text-black/70 hover:text-black dark:text-white/70 dark:hover:text-white"
                >
                  <ChevronRight className="h-4 w-4 rotate-180" />
                  <span className="max-w-[150px] truncate">{prevDoc.title}</span>
                </Link>
              )}
              <div className="flex-1" />
              {nextDoc && (
                <Link
                  href={`/docs/${nextDoc.slug}`}
                  className="flex items-center gap-2 text-sm text-black/70 hover:text-black dark:text-white/70 dark:hover:text-white"
                >
                  <span className="max-w-[150px] truncate">{nextDoc.title}</span>
                  <ChevronRight className="h-4 w-4" />
                </Link>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
    </>
  );
}
