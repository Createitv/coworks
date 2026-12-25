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
import { DocCodeCopy } from "./doc-code-copy";
import { PricingComparisonCards } from "@/components/docs/PricingComparisonCards";
import { BreadcrumbJsonLd, ArticleJsonLd, FAQJsonLd, HowToJsonLd } from "@/components/seo/JsonLd";

const docHowToMap: Record<string, { name: string; description: string; steps: { name: string; text: string }[] }> = {
  setup: {
    name: "How to Open and Set Up Claude Cowork",
    description: "Sign in with an eligible paid Claude plan, open Cowork on web or Claude Desktop, and run your first verified local folder task.",
    steps: [
      { name: "Verify an eligible paid Claude plan", text: "Confirm your account is on Claude Pro ($20/month), Max, Team, or Enterprise. Claude Free does not include Cowork." },
      { name: "Sign in to Claude web or Claude Desktop", text: "Open claude.ai for cloud tasks or install Claude Desktop from claude.com/download when your workflow needs local folders." },
      { name: "Start a Cowork task", text: "Select Cowork in the message box, or describe your multi-step deliverable directly if your account uses the unified Claude interface." },
      { name: "Connect a dedicated staging folder", text: "Copy 3–5 sample files into a plain local folder, connect it in Claude Desktop, and review requested permissions before running." },
    ],
  },
  "google-workspace-connector": {
    name: "How to Connect Google Workspace to Claude Cowork",
    description: "Connect Gmail, Google Drive, and Google Calendar to Claude Cowork and verify read-only access before enabling write actions.",
    steps: [
      { name: "Open Connectors in Customize", text: "In Claude, navigate to Customize -> Connectors and select Gmail, Google Drive, or Google Calendar." },
      { name: "Authenticate the intended Google account", text: "Sign in to the right personal or work Google account and review requested scopes." },
      { name: "Confirm admin approval for work accounts", text: "For Team or Enterprise workspaces, verify that both the Google Workspace admin and Claude workspace owner approved the connector." },
      { name: "Run a read-only verification query", text: "Ask Claude to locate one known email, event, or Drive document by exact title before enabling drafts or edits." },
    ],
  },
  "microsoft-365-connector": {
    name: "How to Connect Microsoft 365 to Claude Cowork",
    description: "Set up Outlook, OneDrive, SharePoint, Calendar, and Teams in Claude Cowork with personal or Microsoft Entra approval.",
    steps: [
      { name: "Open Customize -> Connectors", text: "Select Microsoft 365 inside Claude's connector settings and choose personal or work/school account." },
      { name: "Complete Microsoft Entra and workspace consent", text: "For work accounts, confirm Microsoft Entra admin consent and Claude organization connector enablement." },
      { name: "Test one known read-only record", text: "Verify one known Outlook message, OneDrive file, or Teams channel post before approving write actions." },
    ],
  },
  "plugins-and-connectors": {
    name: "How to Install and Verify a Claude Cowork Plugin",
    description: "Inspect permissions, install a plugin from Customize -> Plugins, and test it safely on a read-only sample.",
    steps: [
      { name: "Open Customize -> Plugins -> Discover", text: "Open Claude's Customize panel and browse official or workspace-approved plugins." },
      { name: "Inspect bundled skills and connectors", text: "Review what skills, commands, and external account permissions the plugin requests before clicking Add." },
      { name: "Run a narrow read-only test", text: "Test the plugin against one known document or synthetic sample and verify citations before granting write access." },
    ],
  },
  "claude-cowork-windows": {
    name: "How to Install and Set Up Claude Cowork on Windows",
    description: "Download Claude Desktop for Windows, configure a local non-OneDrive staging folder, and run a safe verification task.",
    steps: [
      { name: "Download Claude Desktop for Windows", text: "Install or update the official Claude Desktop app from claude.com/download." },
      { name: "Sign in with a paid Claude plan", text: "Sign in to your Claude Pro, Max, Team, or Enterprise workspace." },
      { name: "Create a local non-OneDrive staging folder", text: "Copy 3–5 test files into C:\\Cowork-Staging so OneDrive cloud-only stubs do not block local reads." },
      { name: "Run a read-only folder verification", text: "Connect the staging folder in Claude Desktop and ask Cowork to list filenames and sizes before editing anything." },
    ],
  },
};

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
  "google-workspace-connector": [
    {
      question: "How do I connect Gmail, Google Drive, and Calendar to Claude Cowork?",
      answer:
        "Open Customize -> Connectors in Claude, choose Gmail, Google Drive, or Google Calendar, and sign in to the intended Google account. Run a read-only test on one known message, file, or event before allowing drafts or edits.",
    },
    {
      question: "Why can't Claude Cowork access my Google Workspace files?",
      answer:
        "In managed Team or Enterprise organizations, both the Google Workspace administrator and the Claude workspace owner may need to approve the connector. Also verify that the connected Google account can open the target file directly.",
    },
  ],
  "microsoft-365-connector": [
    {
      question: "What Microsoft 365 apps work with Claude Cowork?",
      answer:
        "Anthropic documents Microsoft 365 connector support for Outlook, Calendar, OneDrive, SharePoint, and Microsoft Teams, scoped to the permissions of the connected personal or work/school Microsoft account.",
    },
    {
      question: "Why does Microsoft 365 connector ask for admin consent?",
      answer:
        "Work and school Microsoft accounts belong to a Microsoft Entra tenant. Both a Microsoft Entra administrator and a Claude Team or Enterprise workspace owner may need to approve the integration before it returns data.",
    },
  ],
  "plugins-and-connectors": [
    {
      question: "What is the difference between a Claude plugin, connector, and skill?",
      answer:
        "A connector grants Claude access to an external service (such as Gmail, Drive, or Slack), a skill provides reusable task instructions, and a plugin bundles skills, commands, and connectors into one installable workflow package.",
    },
    {
      question: "How should I test a new Claude Cowork plugin safely?",
      answer:
        "Inspect its included skills and requested permissions first, connect only the intended account, and run a narrow read-only query on one known document or record before approving any write actions.",
    },
  ],
  troubleshooting: [
    {
      question: "Why is Claude Cowork not showing up in my account?",
      answer:
        "You may be on the unified Claude interface where Cowork runs directly in the main chat box, signed into a Free account instead of a paid plan, running an older Claude Desktop build, or inside a work workspace where an admin has not enabled Cowork.",
    },
    {
      question: "Why can't Claude Cowork read files in my local folder?",
      answer:
        "Confirm Claude Desktop is open, the folder is explicitly connected in the current session, and the files are stored locally on disk rather than as online-only iCloud or OneDrive placeholders.",
    },
  ],
  "claude-design": [
    {
      question: "What is Claude Design in Claude Cowork?",
      answer:
        "Claude Design is Anthropic Labs' text-to-prototype capability inside Claude Cowork that turns written briefs, brand tokens, and reference screenshots into clickable HTML/CSS prototypes for rapid stakeholder alignment.",
    },
    {
      question: "Does Claude Design replace Figma or Canva?",
      answer:
        "No. Claude Design is fastest for zero-to-one layout exploration and interactive PRD prototypes, while Figma remains best for multi-designer vector design systems and Canva excels at brand-locked marketing templates.",
    },
  ],
  "claude-cowork-windows": [
    {
      question: "Does Claude Cowork work on Windows 11 and Windows 10?",
      answer:
        "Yes. Claude Cowork runs on Windows inside the official Claude Desktop app (download from claude.com/download) as well as Claude on the web for eligible paid plans (Pro, Max, Team, and Enterprise).",
    },
    {
      question: "Why can't Claude Cowork read my Windows Documents or OneDrive files?",
      answer:
        "Windows OneDrive Files On-Demand replaces older files with 0-byte cloud placeholders. Copy your task files into a plain local folder like C:\\Cowork-Staging or mark the OneDrive folder to Always keep on this device.",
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
  const howTo = docHowToMap[slug];
  const docBySlug = new Map(allDocs.map((item) => [item.slug, item]));
  const readingMinutes = Math.max(2, Math.round(doc.content.trim().split(/\s+/).length / 210));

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
      {howTo && <HowToJsonLd name={howTo.name} description={howTo.description} steps={howTo.steps} />}
      <DocCodeCopy />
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
              href="/docs/introduction"
              className="hidden text-sm font-medium text-[#141413]/70 hover:text-[#141413] dark:text-[#faf9f5]/70 dark:hover:text-[#faf9f5] md:inline"
            >
              What is Cowork
            </Link>
            <Link
              href="/docs/plans-and-pricing"
              className="hidden text-sm font-medium text-[#141413]/70 hover:text-[#141413] dark:text-[#faf9f5]/70 dark:hover:text-[#faf9f5] md:inline"
            >
              Pricing
            </Link>
            <Link
              href="/docs/setup"
              className="hidden text-sm font-medium text-[#141413]/70 hover:text-[#141413] dark:text-[#faf9f5]/70 dark:hover:text-[#faf9f5] md:inline"
            >
              Setup
            </Link>
            <Link
              href="/docs"
              className="hidden items-center gap-1 text-sm font-medium text-[#141413]/70 hover:text-[#141413] dark:text-[#faf9f5]/70 dark:hover:text-[#faf9f5] sm:flex"
            >
              All Docs <ExternalLink className="h-3 w-3" />
            </Link>
            <Link
              href="/library"
              data-track="doc_header_library"
              className="hidden rounded-full bg-[#d97757] px-3 py-1 text-xs font-semibold text-[#faf9f5] transition hover:bg-[#c15f3c] sm:inline-flex"
            >
              Find resources
            </Link>
            <Link
              href="/videos"
              className="hidden text-sm font-medium text-[#141413]/70 hover:text-[#141413] dark:text-[#faf9f5]/70 dark:hover:text-[#faf9f5] lg:inline"
            >
              Videos
            </Link>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl lg:flex">
        {/* Sidebar grouped by section to reduce clutter & link dilution */}
        <aside className="hidden w-72 shrink-0 border-r border-[#e8e6dc] bg-white/75 dark:border-white/10 dark:bg-[#191816] lg:block">
          <nav aria-label="Guide sections" className="sticky top-16 max-h-[calc(100dvh-4rem)] space-y-2 overflow-y-auto p-4">
            <p className="mb-2 px-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#141413]/50 dark:text-[#faf9f5]/50">
              Claude Cowork Handbook ({allDocs.length})
            </p>
            {docSections.map((group) => {
              const isCurrentGroup = group.slugs.some((entry) => entry === slug);
              const groupDocs = group.slugs
                .map((entry) => docBySlug.get(entry))
                .filter((item): item is NonNullable<typeof item> => Boolean(item));
              return (
                <details
                  key={group.id}
                  open={isCurrentGroup}
                  className="group rounded-xl border border-transparent open:border-[#e8e6dc] open:bg-[#faf9f5]/60 dark:open:border-white/10 dark:open:bg-white/[0.02]"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between rounded-xl px-3 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#141413]/70 hover:bg-[#e8e6dc]/45 dark:text-[#faf9f5]/75 dark:hover:bg-white/5 [&::-webkit-details-marker]:hidden">
                    <span>{group.label}</span>
                    <span className="flex items-center gap-1.5 text-[11px] font-normal opacity-70">
                      {groupDocs.length}
                      <ChevronRight className="h-3.5 w-3.5 transition group-open:rotate-90" />
                    </span>
                  </summary>
                  <div className="space-y-0.5 px-1.5 pb-2 pt-1">
                    {groupDocs.map((docItem) => (
                      <Link
                        key={docItem.slug}
                        href={`/docs/${docItem.slug}`}
                        className={`flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-left text-sm transition ${
                          slug === docItem.slug
                            ? "bg-[#d97757]/12 font-semibold text-[#a84927] dark:bg-[#d97757]/18 dark:text-[#f0a58b]"
                            : "text-[#141413]/75 hover:bg-[#e8e6dc]/50 dark:text-[#faf9f5]/75 dark:hover:bg-white/5"
                        }`}
                      >
                        {iconMap[docItem.slug] || <BookOpen className="h-3.5 w-3.5 shrink-0 opacity-70" />}
                        <span className="leading-snug">{docItem.title}</span>
                      </Link>
                    ))}
                  </div>
                </details>
              );
            })}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="min-w-0 flex-1 px-4 py-10 sm:px-6 lg:px-12 lg:py-12">
          <div className="mx-auto max-w-3xl">
            <div className="mb-8">
              <div className="mb-3 flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#c15f3c] dark:text-[#d97757]">
                <span>{section?.label ?? "Claude Cowork Guide"}</span>
                <span className="opacity-40">·</span>
                <span className="text-[#141413]/55 dark:text-[#faf9f5]/55">Guide {doc.order} of {allDocs.length}</span>
                <span className="opacity-40">·</span>
                <span className="text-[#141413]/55 dark:text-[#faf9f5]/55">{readingMinutes} min read</span>
              </div>
              <h1 className="font-serif text-3xl font-medium tracking-tight text-[#141413] sm:text-4xl dark:text-[#faf9f5]">
                {doc.title}
              </h1>
            </div>

            {slug === "plans-and-pricing" && <PricingComparisonCards />}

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
              <p className="mt-3 text-xs"><a href={`/knowledge/${slug}.md`} rel="nofollow" data-track="doc_markdown_click" className="text-[#141413]/60 underline underline-offset-4 hover:text-[#c15f3c] dark:text-[#faf9f5]/60 dark:hover:text-[#d97757]">Read this guide as Markdown</a></p>
              {relatedDocs.length > 0 && (
                <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[#e8e6dc] pt-3 text-xs dark:border-white/10">
                  <span className="font-semibold uppercase tracking-[0.14em] text-[#141413]/55 dark:text-[#faf9f5]/55">Next step:</span>
                  <Link
                    href={`/docs/${relatedDocs[0].slug}`}
                    data-track="doc_quick_next"
                    className="inline-flex items-center gap-1 rounded-full bg-[#faf9f5] px-3 py-1 font-medium text-[#141413] ring-1 ring-[#e8e6dc] transition hover:ring-[#d97757] dark:bg-white/5 dark:text-[#faf9f5] dark:ring-white/15"
                  >
                    {relatedDocs[0].title}
                    <ChevronRight className="h-3.5 w-3.5 text-[#c15f3c] dark:text-[#d97757]" />
                  </Link>
                  <Link
                    href="/docs/templates"
                    data-track="doc_quick_templates"
                    className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-medium text-[#141413]/75 underline underline-offset-4 hover:text-[#c15f3c] dark:text-[#faf9f5]/75 dark:hover:text-[#d97757]"
                  >
                    Copy prompt templates
                  </Link>
                </div>
              )}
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
                    <li key={video.slug}><Link href={videoPath(video)} data-track="doc_related_video" className="underline underline-offset-4">{video.title}</Link></li>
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
                      <Link href={`/docs/${entry.slug}`} data-track="doc_related_guide" className="underline underline-offset-4">{entry.title}</Link>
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
                  data-track="doc_prev_click"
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
                  data-track="doc_next_click"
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
