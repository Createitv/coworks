import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
  Clock,
  FileSpreadsheet,
  FolderOpen,
  GitCompare,
  Play,
  Plug,
  Search,
  ShieldCheck,
  Sparkles,
  Workflow,
  X,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { FAQJsonLd } from "@/components/seo/JsonLd";

const pillars = [
  {
    step: "01",
    title: "Brief & Approved Sources",
    description:
      "Point Cowork at a dedicated local staging folder or connect Google Workspace, Microsoft 365, Notion, Linear, or HubSpot.",
    icon: FolderOpen,
  },
  {
    step: "02",
    title: "Multi-Step Execution",
    description:
      "Cowork breaks your request into steps—reading files, running connectors, and pausing for human approval before writes.",
    icon: Workflow,
  },
  {
    step: "03",
    title: "Verifiable Deliverables",
    description:
      "Get formula-checked spreadsheets, cited meeting briefs, slide outlines, or dry-run file move plans you can audit in minutes.",
    icon: ShieldCheck,
  },
];

const capabilities = [
  {
    title: "Local Folder Access",
    description: "Work directly on staged Mac & Windows folders without manual uploads—avoiding cloud-sync stub errors.",
    href: "/docs/download-and-platforms",
    icon: FolderOpen,
  },
  {
    title: "Formula-First Excel & PDFs",
    description: "Extract receipts and PDFs into three-tab workbooks using live SUMIFS formulas and automated check flags.",
    href: "/docs/excel-and-spreadsheets",
    icon: FileSpreadsheet,
  },
  {
    title: "70 Reviewed Plugins & MCPs",
    description: "Every connector documents official provenance, permission boundaries, risks, and a read-only safe first test.",
    href: "/docs/mcp-servers-guide",
    icon: Plug,
  },
  {
    title: "Scheduled Recurring Tasks",
    description: "Automate weekly status reports and meeting prep once you have verified a single manual run.",
    href: "/docs/scheduled-tasks",
    icon: Clock,
  },
  {
    title: "Least-Privilege Security",
    description: "Staging folders, read-only connector verification, prompt-injection guardrails, and enterprise IT checklists.",
    href: "/docs/security-and-enterprise",
    icon: ShieldCheck,
  },
  {
    title: "Honest Tool Comparisons",
    description: "Know when to use Cowork vs. Claude Code, Make/n8n/Zapier, ChatGPT, Copilot, or Gemini—without hype.",
    href: "/docs/cowork-vs-claude-code",
    icon: GitCompare,
  },
];

const plans = [
  {
    name: "Claude Free",
    price: "$0",
    period: "/month",
    badge: "No Cowork",
    highlight: false,
    summary: "Standard Claude chat and basic tools without Cowork.",
    items: [
      { included: true, text: "Standard Claude chat on web & mobile" },
      { included: false, text: "Claude Cowork multi-step workflows" },
      { included: false, text: "Local folder & Desktop agent access" },
      { included: false, text: "Higher usage allowances" },
    ],
    href: "/docs/plans-and-pricing",
    cta: "Compare plan limits",
  },
  {
    name: "Claude Pro",
    price: "$20",
    period: "/month",
    badge: "Most Popular",
    highlight: true,
    summary: "Full Claude Cowork access for personal productivity and weekly workflows.",
    items: [
      { included: true, text: "Claude Cowork on Desktop, Web & Mobile" },
      { included: true, text: "Local folder access & workplace connectors" },
      { included: true, text: "5x higher usage than Free" },
      { included: true, text: "Best starting tier for most individuals" },
    ],
    href: "/docs/plans-and-pricing",
    cta: "Check Pro eligibility",
  },
  {
    name: "Claude Max & Team",
    price: "$100+",
    period: "/month",
    badge: "Heavy & Work Use",
    highlight: false,
    summary: "Built for daily multi-file batches, scheduled tasks, and managed teams.",
    items: [
      { included: true, text: "Everything in Pro with much higher limits" },
      { included: true, text: "Handles large PDF & folder batches reliably" },
      { included: true, text: "Team/Enterprise admin & connector governance" },
      { included: true, text: "See our token-saving guide before upgrading" },
    ],
    href: "/docs/usage-limits",
    cta: "Read usage limits guide",
  },
];

const exercises = [
  {
    title: "Turn receipts into a checked spreadsheet",
    description:
      "Download 3 synthetic receipts, run the exact prompt, and grade duplicates, blanks, and currency totals against our answer key.",
    href: "/docs/receipt-audit",
    image: "/docs/illustrations/receipt-audit-480.webp",
  },
  {
    title: "Write a research brief with sources",
    description:
      "Compare three sample documents, flag missing evidence, and separate verified facts from recommendations.",
    href: "/docs/research-brief",
    image: "/docs/illustrations/research-brief-480.webp",
  },
];

const library = [
  { title: "53 Written Guides", description: "Setup, pricing, comparisons, Excel, PDF, slides, security", href: "/docs", icon: BookOpen },
  { title: "70 Plugins & MCPs", description: "Reviewed compatibility, permissions & safe tests", href: "/library", icon: Plug },
  { title: "24 Video Walkthroughs", description: "Curated official and community tutorials", href: "/videos", icon: Play },
  { title: "Search All Resources", description: "Filter guides, templates, MCPs, and videos", href: "/resources", icon: Search },
];

const featuredResources = [
  { label: "What is Claude Cowork?", href: "/docs/introduction" },
  { label: "Cowork vs. Claude Code", href: "/docs/cowork-vs-claude-code" },
  { label: "Download (Mac & Windows)", href: "/docs/download-and-platforms" },
  { label: "Cowork vs. Make & n8n", href: "/docs/cowork-vs-automation-tools" },
  { label: "Excel & Spreadsheets", href: "/docs/excel-and-spreadsheets" },
  { label: "PDF Workflows", href: "/docs/pdf-workflows" },
  { label: "MCP Servers Guide", href: "/docs/mcp-servers-guide" },
  { label: "Security & Enterprise", href: "/docs/security-and-enterprise" },
  { label: "Usage Limits", href: "/docs/usage-limits" },
  { label: "Notion MCP", href: "/library/resources/notion-mcp" },
  { label: "Linear MCP", href: "/library/resources/linear-mcp" },
  { label: "Google Analytics MCP", href: "/library/resources/google-analytics-mcp" },
];

const homeFaqs = [
  {
    question: "Is Claude Cowork free?",
    answer:
      "Anthropic lists Claude Cowork for eligible paid Claude plans (such as Pro, Max, Team, and Enterprise), depending on device and workspace settings. Coworks.dev itself is a free, independent guide.",
  },
  {
    question: "Do I need an account to read these guides?",
    answer:
      "No. Coworks.dev is an independent, public guide with no paywall or ads. Claude itself is operated separately by Anthropic.",
  },
  {
    question: "Can I use Cowork without Claude Desktop?",
    answer:
      "Some cloud and connector tasks work on Claude web where enabled. Use Claude Desktop on macOS or Windows whenever a task needs direct local folder access.",
  },
];

export function HomeGuide() {
  return (
    <>
      {/* Section 2: How Claude Cowork Works (3-Pillar Architecture) */}
      <section id="how-it-works" aria-labelledby="pillars-title" className="scroll-mt-24">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9a4420] dark:text-[#f3b695]">
              How it works
            </p>
            <h2 id="pillars-title" className="mt-1 font-serif text-2xl font-semibold tracking-tight sm:text-3xl">
              From raw folder to audited deliverable in three steps
            </h2>
          </div>
          <Link href="/docs/how-it-works" className="text-sm font-semibold text-[#9a4420] underline-offset-4 hover:underline dark:text-[#f3b695]">
            Read the full architecture →
          </Link>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {pillars.map(({ step, title, description, icon: Icon }) => (
            <article
              key={step}
              className="rounded-2xl border border-black/10 bg-white p-6 shadow-xs dark:border-white/10 dark:bg-[#141210]"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex size-10 items-center justify-center rounded-xl bg-[#c2633b]/10 text-[#9a4420] dark:bg-[#d97745]/15 dark:text-[#f3b695]">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <span className="font-mono text-xs font-semibold opacity-45">{step}</span>
              </div>
              <h3 className="mt-4 text-lg font-semibold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed opacity-75">{description}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Section 3: Key Capabilities Grid */}
      <section id="use-cases" aria-labelledby="capabilities-title" className="scroll-mt-24">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9a4420] dark:text-[#f3b695]">
              Core capabilities
            </p>
            <h2 id="capabilities-title" className="mt-1 font-serif text-2xl font-semibold tracking-tight sm:text-3xl">
              What Claude Cowork does well—and how to verify it
            </h2>
          </div>
          <Link href="/docs/use-cases" className="text-sm font-semibold text-[#9a4420] underline-offset-4 hover:underline dark:text-[#f3b695]">
            Explore all use cases →
          </Link>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {capabilities.map(({ title, description, href, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className="group flex flex-col justify-between rounded-2xl border border-black/10 bg-white p-5 transition hover:border-[#c2633b]/50 hover:shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 dark:border-white/10 dark:bg-[#141210] dark:hover:border-[#f3b695]/50"
            >
              <div>
                <Icon className="size-5 text-[#c2633b] dark:text-[#f3b695]" aria-hidden="true" />
                <h3 className="mt-3 text-base font-semibold group-hover:text-[#9a4420] dark:group-hover:text-[#f3b695]">
                  {title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed opacity-75">{description}</p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold opacity-65 group-hover:opacity-100">
                Read guide <ArrowRight className="size-3.5 transition group-hover:translate-x-0.5" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Section 4: Transparent Official Plans & Pricing Reference */}
      <section
        id="pricing"
        aria-labelledby="pricing-title"
        className="scroll-mt-24 rounded-[2rem] border border-black/10 bg-[#faf7f0] p-6 sm:p-8 lg:p-10 dark:border-white/10 dark:bg-[#15120f]"
      >
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9a4420] dark:text-[#f3b695]">
              Plans &amp; pricing reference
            </p>
            <h2 id="pricing-title" className="mt-1 font-serif text-2xl font-semibold tracking-tight sm:text-3xl">
              Which Claude plan includes Cowork?
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed opacity-75">
              Independent summary of Anthropic’s published tiers (checked Dec 2026). Coworks.dev is free to read—subscriptions are billed directly by Anthropic.
            </p>
          </div>
          <a
            href="https://claude.com/pricing"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#9a4420] underline underline-offset-4 dark:text-[#f3b695]"
          >
            Official Anthropic pricing <ArrowUpRight className="size-4" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-6 grid gap-4 lg:grid-cols-3">
          {plans.map((plan) => (
            <article
              key={plan.name}
              className={`flex flex-col justify-between rounded-2xl border p-6 ${
                plan.highlight
                  ? "border-[#c2633b] bg-white shadow-sm ring-1 ring-[#c2633b]/20 dark:border-[#d97745] dark:bg-[#1c1612] dark:ring-[#d97745]/25"
                  : "border-black/10 bg-white/80 dark:border-white/10 dark:bg-[#12100e]"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-lg font-semibold">{plan.name}</h3>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                      plan.highlight
                        ? "bg-[#c2633b] text-white dark:bg-[#d97745] dark:text-[#14100d]"
                        : "bg-black/5 text-black/70 dark:bg-white/10 dark:text-white/75"
                    }`}
                  >
                    {plan.badge}
                  </span>
                </div>
                <div className="mt-3 flex items-baseline gap-1">
                  <span className="font-serif text-3xl font-semibold">{plan.price}</span>
                  <span className="text-sm opacity-65">{plan.period}</span>
                </div>
                <p className="mt-2 text-sm opacity-75">{plan.summary}</p>
                <ul className="mt-4 space-y-2.5 border-t border-black/10 pt-4 text-sm dark:border-white/10">
                  {plan.items.map((item) => (
                    <li key={item.text} className="flex items-start gap-2">
                      {item.included ? (
                        <Check className="mt-0.5 size-4 shrink-0 text-[#2f6b4f] dark:text-[#86d2aa]" aria-hidden="true" />
                      ) : (
                        <X className="mt-0.5 size-4 shrink-0 opacity-40" aria-hidden="true" />
                      )}
                      <span className={item.included ? "" : "opacity-55"}>{item.text}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <Link
                href={plan.href}
                className={`mt-6 inline-flex min-h-10 items-center justify-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition ${
                  plan.highlight
                    ? "bg-[#c2633b] text-white hover:bg-[#a9502b] dark:bg-[#d97745] dark:text-[#14100d] dark:hover:bg-[#e58958]"
                    : "border border-black/15 hover:border-black/40 dark:border-white/15 dark:hover:border-white/40"
                }`}
              >
                {plan.cta} <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>
      </section>

      {/* Section 5: Reproducible Exercises (Our Differentiated Moat) */}
      <section id="examples" aria-labelledby="exercise-title" className="scroll-mt-24">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9a4420] dark:text-[#f3b695]">
              Hands-on benchmarks
            </p>
            <h2 id="exercise-title" className="mt-1 font-serif text-2xl font-semibold tracking-tight sm:text-3xl">
              Practice with files you can actually verify
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed opacity-75">
              Unlike generic prompt lists, every Coworks.dev exercise includes synthetic inputs and an expected answer key so you can grade accuracy yourself.
            </p>
          </div>
          <Link href="/docs/templates" className="text-sm font-semibold text-[#9a4420] underline underline-offset-4 dark:text-[#f3b695]">
            Browse prompt templates →
          </Link>
        </div>

        <div id="workflow" className="mt-5 grid scroll-mt-24 gap-4 lg:grid-cols-2">
          {exercises.map((item) => (
            <article
              key={item.href}
              className="grid overflow-hidden rounded-2xl border border-black/10 bg-white sm:grid-cols-[10rem_1fr] dark:border-white/10 dark:bg-[#141210]"
            >
              <Image
                src={item.image}
                alt=""
                width={480}
                height={320}
                sizes="(min-width: 640px) 160px, 90vw"
                className="h-full max-h-44 w-full object-cover sm:max-h-none"
              />
              <div className="flex flex-col justify-between p-5">
                <div>
                  <h3 className="text-lg font-semibold leading-tight">
                    <Link className="underline-offset-4 hover:underline" href={item.href}>
                      {item.title}
                    </Link>
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed opacity-75">{item.description}</p>
                </div>
                <Link
                  aria-label={`Open exercise: ${item.title}`}
                  href={item.href}
                  className="mt-4 inline-flex min-h-9 items-center gap-2 text-sm font-semibold text-[#9a4420] underline-offset-4 hover:underline dark:text-[#f3b695]"
                >
                  Open exercise <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Section 6: Explore the Library & Topic Hub */}
      <section
        id="cta"
        aria-labelledby="library-title"
        className="scroll-mt-24 rounded-[2rem] border border-[#c2633b]/20 bg-[#f7efe2] px-6 py-7 sm:p-8 dark:border-[#d97745]/20 dark:bg-[#191410]"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 id="library-title" className="font-serif text-2xl font-semibold tracking-tight sm:text-3xl">
            Explore the complete Cowork hub
          </h2>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold opacity-70">
            <Sparkles className="size-3.5 text-[#c2633b] dark:text-[#f3b695]" aria-hidden="true" />
            100% public · AI-readable via /llms.txt
          </span>
        </div>

        <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {library.map(({ title, description, href, icon: Icon }) => (
            <li key={href}>
              <Link
                href={href}
                className="group block h-full rounded-xl border border-black/10 bg-white/80 p-4 transition hover:border-[#c2633b]/50 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 dark:border-white/10 dark:bg-black/25 dark:hover:border-[#f3b695]/50 dark:hover:bg-black/40"
              >
                <Icon className="mb-2.5 size-5 text-[#c2633b] dark:text-[#f3b695]" aria-hidden="true" />
                <span className="block font-semibold group-hover:underline">{title}</span>
                <span className="mt-1 block text-xs leading-relaxed opacity-75">{description}</span>
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-6 border-t border-black/10 pt-5 dark:border-white/10">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] opacity-65">
            Popular guides, comparisons &amp; MCP connectors
          </p>
          <ul className="mt-3 flex flex-wrap gap-2 text-sm">
            {featuredResources.map(({ label, href }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="inline-block rounded-full border border-black/15 bg-white/75 px-3.5 py-1.5 text-xs font-medium transition hover:border-[#c2633b] hover:text-[#9a4420] sm:text-sm dark:border-white/15 dark:bg-white/5 dark:hover:border-[#f3b695] dark:hover:text-[#f3b695]"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Section 7: FAQ */}
      <section id="faq" aria-labelledby="faq-title" className="scroll-mt-24">
        <FAQJsonLd items={homeFaqs} />
        <h2 id="faq-title" className="font-serif text-2xl font-semibold tracking-tight sm:text-3xl">
          Common Claude Cowork questions
        </h2>
        <dl className="mt-5 grid gap-5 sm:grid-cols-3">
          <div className="rounded-2xl border border-black/10 bg-white p-5 dark:border-white/10 dark:bg-[#141210]">
            <dt className="font-semibold">Is Claude Cowork free?</dt>
            <dd className="mt-2 text-sm leading-relaxed opacity-75">
              Anthropic lists Cowork for eligible paid Claude plans. See our{" "}
              <Link href="/docs/plans-and-pricing" className="font-medium text-[#9a4420] underline underline-offset-4 dark:text-[#f3b695]">
                plans and pricing breakdown
              </Link>{" "}
              before subscribing.
            </dd>
          </div>
          <div className="rounded-2xl border border-black/10 bg-white p-5 dark:border-white/10 dark:bg-[#141210]">
            <dt className="font-semibold">Do I need an account to read these guides?</dt>
            <dd className="mt-2 text-sm leading-relaxed opacity-75">
              No. Coworks.dev is an independent, ad-free public guide. Claude itself is operated separately by Anthropic.
            </dd>
          </div>
          <div className="rounded-2xl border border-black/10 bg-white p-5 dark:border-white/10 dark:bg-[#141210]">
            <dt className="font-semibold">Can I use Cowork without Claude Desktop?</dt>
            <dd className="mt-2 text-sm leading-relaxed opacity-75">
              Some cloud tasks work on web where enabled. Use Claude Desktop for local folders and check{" "}
              <Link href="/docs/download-and-platforms" className="font-medium text-[#9a4420] underline underline-offset-4 dark:text-[#f3b695]">
                macOS, Windows &amp; Web support
              </Link>
              .
            </dd>
          </div>
        </dl>
        <Link href="/docs/faq" className="mt-5 inline-block text-sm font-semibold text-[#9a4420] underline underline-offset-4 dark:text-[#f3b695]">
          Read all frequently asked questions →
        </Link>
      </section>
    </>
  );
}
