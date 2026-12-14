import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Briefcase,
  Check,
  ChevronDown,
  Clock,
  Cpu,
  FileSpreadsheet,
  FolderOpen,
  GitCompare,
  Lock,
  Megaphone,
  Play,
  Plug,
  Scale,
  Search,
  ShieldCheck,
  Sparkles,
  Users,
  X,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { FAQJsonLd } from "@/components/seo/JsonLd";

const coreCapabilities = [
  {
    title: "Local Folder Staging",
    description:
      "Connect dedicated macOS and Windows staging folders directly in Claude Desktop—while avoiding OneDrive and iCloud placeholder stub failures.",
    href: "/docs/download-and-platforms",
    icon: FolderOpen,
  },
  {
    title: "Formula-First Excel, PDFs & Slides",
    description:
      "Turn raw invoices, PDFs, and quarterly reports into live-formula .xlsx workbooks and outline-approved .pptx decks with zero silent math errors.",
    href: "/docs/excel-and-spreadsheets",
    icon: FileSpreadsheet,
  },
  {
    title: "Honest Tool Comparisons",
    description:
      "Clear boundaries on when to pick Cowork vs. Claude Code, Make/n8n/Zapier, ChatGPT, Copilot, Gemini, or open-source MCP clients.",
    href: "/docs/cowork-vs-claude-code",
    icon: GitCompare,
  },
  {
    title: "Usage Limits & Token Hygiene",
    description:
      "Multi-step agent runs consume more allowance than chat. Cut token burn by 50–70% with bounded folders, 3-file dry runs, and 100-line memory.",
    href: "/docs/usage-limits",
    icon: Clock,
  },
];

const ecosystemLayers = [
  {
    title: "Skills",
    description:
      "Reusable domain instructions, output schemas, and anti-hallucination rubrics—start with plain Markdown before packaging.",
    href: "/docs/build-custom-plugin",
    linkText: "How to build custom skills",
    icon: Sparkles,
  },
  {
    title: "MCP Connectors",
    description:
      "Scoped Model Context Protocol integrations for Google Workspace, Microsoft 365, Notion, Linear, HubSpot, GA4, Stripe, and Supabase.",
    href: "/docs/mcp-servers-guide",
    linkText: "Read the 3-connector rule",
    icon: Plug,
  },
  {
    title: "Bundled Plugins",
    description:
      "Role-ready packages combining skills, commands, and connectors across Finance, Marketing, Sales, Legal, HR, and Engineering.",
    href: "/library",
    linkText: "Explore all 70 reviewed tools",
    icon: Cpu,
  },
];

const popularMcps = [
  { label: "Google Workspace", href: "/docs/google-workspace-connector" },
  { label: "Microsoft 365", href: "/docs/microsoft-365-connector" },
  { label: "Notion MCP", href: "/library/resources/notion-mcp" },
  { label: "Linear MCP", href: "/library/resources/linear-mcp" },
  { label: "Jira MCP", href: "/library/resources/jira-mcp" },
  { label: "Google Analytics MCP", href: "/library/resources/google-analytics-mcp" },
  { label: "HubSpot MCP", href: "/library/resources/hubspot-mcp" },
  { label: "Stripe MCP", href: "/library/resources/stripe-mcp" },
  { label: "Supabase MCP", href: "/library/resources/supabase-mcp" },
  { label: "Context7 MCP", href: "/library/resources/context7-mcp" },
  { label: "Claude Mem", href: "/library/resources/claude-mem-skill" },
  { label: "PostHog MCP", href: "/library/resources/posthog-mcp" },
];

const rolePlaybooks = [
  {
    role: "Marketing & SEO",
    description: "GSC CTR audits, competitor sitemaps, GA4/HubSpot synthesis, and editorial briefs.",
    href: "/docs/for-marketing-and-seo",
    icon: Megaphone,
  },
  {
    role: "Finance & Legal",
    description: "Formula-first invoice reconciliation and contract clause matrices with page citations.",
    href: "/docs/for-finance-and-legal",
    icon: Scale,
  },
  {
    role: "Sales & CRM",
    description: "Pre-call account briefs, RFP matrices, pipeline hygiene, and draft-only recaps.",
    href: "/docs/for-sales-and-crm",
    icon: Briefcase,
  },
  {
    role: "Freelancers & Founders",
    description: "Client proposals, monthly receipt audits, and weekly updates on a $20/mo Pro plan.",
    href: "/docs/for-freelancers-and-solopreneurs",
    icon: Sparkles,
  },
  {
    role: "HR & Recruiting",
    description: "Structured job descriptions, interviewer scorecard synthesis, and 30-60-90 packets.",
    href: "/docs/for-hr-and-recruiting",
    icon: Users,
  },
  {
    role: "Job Search & Prep",
    description: "Gap-honest resume tailoring, cited company briefs, and application trackers.",
    href: "/docs/for-job-search",
    icon: BookOpen,
  },
];

const safetyPillars = [
  {
    title: "You decide what Cowork can access",
    description:
      "Always isolate inputs inside a dedicated staging copy folder—never connect your entire ~/Documents directory.",
  },
  {
    title: "Read-only verification before writes",
    description:
      "Test every new Google, Microsoft, or MCP connector with one known read-only query before enabling drafts or edits.",
  },
  {
    title: "Human approval on external actions",
    description:
      "Require dry-run tables for file moves and draft-only mode for emails, CRM updates, and calendar invites.",
  },
  {
    title: "Enterprise IT & admin controls",
    description:
      "Verify commercial data terms, workspace toggles, Entra/OAuth policies, and plugin allowlists before team rollout.",
  },
];

const exercises = [
  {
    title: "Receipt-to-Spreadsheet Benchmark",
    description:
      "Download 3 synthetic receipts, run the exact prompt, and grade duplicates, blanks, and currency totals (USD 12.50) against our answer key.",
    href: "/docs/receipt-audit",
    image: "/docs/illustrations/receipt-audit-480.webp",
  },
  {
    title: "Cited Research Brief Exercise",
    description:
      "Compare three sample documents, flag missing evidence, and separate verified observations from recommendations.",
    href: "/docs/research-brief",
    image: "/docs/illustrations/research-brief-480.webp",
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
      { included: false, text: "Higher multi-step usage allowances" },
    ],
    href: "/docs/plans-and-pricing",
    cta: "Compare plan limits",
  },
  {
    name: "Claude Pro",
    price: "$20",
    period: "/month ($17 annual)",
    badge: "Most Popular",
    highlight: true,
    summary: "Full Claude Cowork access for individuals, local folders, and weekly workflows.",
    items: [
      { included: true, text: "Claude Cowork on Desktop, Web & Mobile" },
      { included: true, text: "Local folder staging & workplace connectors" },
      { included: true, text: "Ideal for personal productivity & small batches" },
      { included: true, text: "Pair with our token-saving checklist" },
    ],
    href: "/docs/plans-and-pricing",
    cta: "Check Pro eligibility",
  },
  {
    name: "Max, Team & Enterprise",
    price: "$20–$100+",
    period: "/month",
    badge: "Heavy & Teams",
    highlight: false,
    summary: "Max for daily heavy agent runs; Team ($20/seat) & Enterprise for admin governance.",
    items: [
      { included: true, text: "Higher usage windows for large PDF/file batches" },
      { included: true, text: "Scheduled recurring reports & multi-connector runs" },
      { included: true, text: "Team/Enterprise seat & connector admin controls" },
      { included: true, text: "Commercial data terms & security rollout guide" },
    ],
    href: "/docs/security-and-enterprise",
    cta: "Read enterprise guide",
  },
];

const directoryCards = [
  { title: "53 Written Guides", description: "Setup, pricing, comparisons, Excel, PDF, slides & security", href: "/docs", icon: BookOpen },
  { title: "70 Plugins & MCPs", description: "Reviewed compatibility, permissions, risks & safe tests", href: "/library", icon: Plug },
  { title: "28 Video Walkthroughs", description: "Curated official and community tutorials", href: "/videos", icon: Play },
  { title: "Search All Resources", description: "Filter guides, templates, MCPs, scenarios & videos", href: "/resources", icon: Search },
];

const homeFaqs = [
  {
    question: "What is Claude Cowork?",
    answer:
      "Claude Cowork is Anthropic's multi-step task mode inside Claude that works across approved local folders and connected workplace tools to produce finished deliverables like spreadsheets, briefs, slide decks, and organized folders.",
  },
  {
    question: "Is Claude Cowork free?",
    answer:
      "No. Anthropic lists Claude Cowork for eligible paid Claude plans (Pro, Max, Ultra, Team, and Enterprise), depending on device and workspace settings. Coworks.dev itself is a free, ad-free independent guide.",
  },
  {
    question: "What is the difference between Claude Cowork and Claude Code?",
    answer:
      "Choose by your verification loop: use Claude Cowork for office deliverables, spreadsheets, PDFs, and workplace connectors verified by human review; use Claude Code for software repositories verified by git diffs and automated tests.",
  },
  {
    question: "Can I use Claude Cowork on Windows or without Claude Desktop?",
    answer:
      "Yes. Claude Desktop supports both macOS and Windows for local folder workflows, while cloud and connector-only tasks can run on Claude web and mobile where enabled for your plan.",
  },
  {
    question: "Why is the Cowork tab missing in my Claude app?",
    answer:
      "Anthropic unified Chat and Cowork into one experience for many accounts, so you can often start a Cowork task directly in a normal conversation. Otherwise check your active paid plan, update Claude Desktop, or ask your workspace admin.",
  },
];

export function HomeGuide() {
  return (
    <>
      {/* Band 2 (White): Core Capabilities */}
      <section
        id="capabilities"
        aria-labelledby="capabilities-title"
        className="border-t border-[#e8e6dc] bg-white py-16 sm:py-24 dark:border-white/10 dark:bg-[#191816]"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#c15f3c] dark:text-[#d97757]">
              Core capabilities
            </p>
            <h2
              id="capabilities-title"
              className="mt-2 font-serif text-3xl font-medium tracking-tight text-[#141413] sm:text-4xl dark:text-[#faf9f5]"
            >
              Built for real deliverables—with clear boundaries
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#141413]/70 dark:text-[#faf9f5]/70">
              Every guide on Coworks.dev explains what Cowork handles well, where it burns extra tokens, and how to audit the result before you rely on it.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {coreCapabilities.map(({ title, description, href, icon: Icon }) => (
              <Link
                key={href}
                href={href}
                className="group flex flex-col justify-between rounded-2xl border border-[#e8e6dc] bg-[#faf9f5]/60 p-6 transition hover:border-[#141413]/30 hover:bg-[#faf9f5] dark:border-white/10 dark:bg-[#141413] dark:hover:border-white/30"
              >
                <div>
                  <span className="inline-flex size-10 items-center justify-center rounded-xl bg-white text-[#c15f3c] shadow-2xs ring-1 ring-[#e8e6dc] dark:bg-[#1c1b19] dark:text-[#d97757] dark:ring-white/10">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-serif text-xl font-medium text-[#141413] dark:text-[#faf9f5]">
                    {title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#141413]/70 dark:text-[#faf9f5]/70">
                    {description}
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#c15f3c] group-hover:underline underline-offset-4 dark:text-[#d97757]">
                  Read guide <ArrowRight className="size-4 transition group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Band 3 (Warm Ivory): Customize with 70 Plugins, Skills & MCPs */}
      <section
        id="ecosystem"
        aria-labelledby="ecosystem-title"
        className="border-t border-[#e8e6dc] bg-[#faf9f5] py-16 sm:py-24 dark:border-white/10 dark:bg-[#141413]"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#c15f3c] dark:text-[#d97757]">
                Plugins, skills &amp; MCP
              </p>
              <h2
                id="ecosystem-title"
                className="mt-2 font-serif text-3xl font-medium tracking-tight text-[#141413] sm:text-4xl dark:text-[#faf9f5]"
              >
                Customize Cowork with 70 reviewed tools
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#141413]/70 dark:text-[#faf9f5]/70">
                Unlike unverified skill dumps, every listing in our library documents official provenance, permission scopes, risks, and a read-only safe first test.
              </p>
            </div>
            <Link
              href="/library"
              className="inline-flex min-h-10 items-center gap-2 rounded-full bg-[#141413] px-5 py-2 text-sm font-semibold text-[#faf9f5] transition hover:bg-[#2c2b29] dark:bg-[#faf9f5] dark:text-[#141413] dark:hover:bg-[#e8e6dc]"
            >
              Browse full library <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {ecosystemLayers.map(({ title, description, href, linkText, icon: Icon }) => (
              <article
                key={title}
                className="flex flex-col justify-between rounded-2xl border border-[#e8e6dc] bg-white p-6 dark:border-white/10 dark:bg-[#1c1b19]"
              >
                <div>
                  <Icon className="size-5 text-[#c15f3c] dark:text-[#d97757]" aria-hidden="true" />
                  <h3 className="mt-4 font-serif text-xl font-medium">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed opacity-75">{description}</p>
                </div>
                <Link
                  href={href}
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#c15f3c] underline-offset-4 hover:underline dark:text-[#d97757]"
                >
                  {linkText} <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>

          <div className="mt-8 rounded-2xl border border-[#e8e6dc] bg-white p-6 dark:border-white/10 dark:bg-[#1c1b19]">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] opacity-55">
              Most-searched MCP connectors &amp; skills
            </p>
            <ul className="mt-3.5 flex flex-wrap gap-2">
              {popularMcps.map(({ label, href }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="inline-block rounded-full border border-[#e8e6dc] bg-[#faf9f5] px-3.5 py-1.5 text-xs font-medium text-[#141413] transition hover:border-[#c15f3c] hover:text-[#c15f3c] sm:text-sm dark:border-white/15 dark:bg-[#141413] dark:text-[#faf9f5] dark:hover:border-[#d97757] dark:hover:text-[#d97757]"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Band 4 (White): Role-Specific Playbooks */}
      <section
        id="roles"
        aria-labelledby="roles-title"
        className="border-t border-[#e8e6dc] bg-white py-16 sm:py-24 dark:border-white/10 dark:bg-[#191816]"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#c15f3c] dark:text-[#d97757]">
                Playbooks by team
              </p>
              <h2
                id="roles-title"
                className="mt-2 font-serif text-3xl font-medium tracking-tight text-[#141413] sm:text-4xl dark:text-[#faf9f5]"
              >
                Practical workflows across every function
              </h2>
            </div>
            <Link
              href="/docs/case-studies"
              className="text-sm font-semibold text-[#c15f3c] underline-offset-4 hover:underline dark:text-[#d97757]"
            >
              Read measured case studies →
            </Link>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {rolePlaybooks.map(({ role, description, href, icon: Icon }) => (
              <Link
                key={href}
                href={href}
                className="group rounded-2xl border border-[#e8e6dc] bg-[#faf9f5]/50 p-5 transition hover:border-[#141413]/30 hover:bg-[#faf9f5] dark:border-white/10 dark:bg-[#141413] dark:hover:border-white/30"
              >
                <div className="flex items-center gap-2.5">
                  <Icon className="size-4 text-[#c15f3c] dark:text-[#d97757]" aria-hidden="true" />
                  <h3 className="font-serif text-lg font-medium">{role}</h3>
                </div>
                <p className="mt-2 text-sm leading-relaxed opacity-75">{description}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold opacity-65 group-hover:text-[#c15f3c] group-hover:opacity-100 dark:group-hover:text-[#d97757]">
                  Open playbook <ArrowRight className="size-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Band 5 (Warm Ivory): Stay in Control & Verifiable Benchmarks */}
      <section
        id="examples"
        aria-labelledby="safety-title"
        className="border-t border-[#e8e6dc] bg-[#faf9f5] py-16 sm:py-24 dark:border-white/10 dark:bg-[#141413]"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#c15f3c] dark:text-[#d97757]">
                Stay in control
              </p>
              <h2
                id="safety-title"
                className="mt-2 font-serif text-3xl font-medium tracking-tight text-[#141413] sm:text-4xl dark:text-[#faf9f5]"
              >
                Verify accuracy before trusting live work
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#141413]/70 dark:text-[#faf9f5]/70">
                Cowork takes real actions across files and connected apps. Follow least-privilege guardrails and test on our synthetic datasets first.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/docs/security-and-enterprise"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#e8e6dc] bg-white px-4 py-2 text-sm font-semibold transition hover:border-[#141413]/35 dark:border-white/15 dark:bg-[#1c1b19]"
                >
                  <Lock className="size-3.5 text-[#c15f3c] dark:text-[#d97757]" aria-hidden="true" />
                  Security &amp; Enterprise Guide
                </Link>
                <Link
                  href="/docs/sandbox-troubleshooting"
                  className="inline-flex items-center gap-1.5 px-2 py-2 text-sm font-semibold text-[#c15f3c] underline-offset-4 hover:underline dark:text-[#d97757]"
                >
                  Sandbox troubleshooting →
                </Link>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {safetyPillars.map(({ title, description }) => (
                <div
                  key={title}
                  className="rounded-2xl border border-[#e8e6dc] bg-white p-5 dark:border-white/10 dark:bg-[#1c1b19]"
                >
                  <ShieldCheck className="size-5 text-[#2f6b4f] dark:text-[#86d2aa]" aria-hidden="true" />
                  <h3 className="mt-3 text-base font-semibold">{title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed opacity-75">{description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Verifiable Hands-on Exercises */}
          <div id="workflow" className="mt-14 border-t border-[#e8e6dc] pt-12 dark:border-white/10">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <h3 className="font-serif text-2xl font-medium">
                  Practice with synthetic files &amp; answer keys
                </h3>
                <p className="mt-1 text-sm opacity-70">
                  Every exercise ships with sample inputs and expected outputs so you can grade Cowork objectively.
                </p>
              </div>
              <Link
                href="/docs/templates"
                className="text-sm font-semibold text-[#c15f3c] underline-offset-4 hover:underline dark:text-[#d97757]"
              >
                Browse prompt templates →
              </Link>
            </div>

            <div className="mt-6 grid gap-5 lg:grid-cols-2">
              {exercises.map((item) => (
                <article
                  key={item.href}
                  className="grid overflow-hidden rounded-2xl border border-[#e8e6dc] bg-white sm:grid-cols-[10rem_1fr] dark:border-white/10 dark:bg-[#1c1b19]"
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
                      <h4 className="font-serif text-lg font-medium leading-tight">
                        <Link className="underline-offset-4 hover:underline" href={item.href}>
                          {item.title}
                        </Link>
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed opacity-75">{item.description}</p>
                    </div>
                    <Link
                      aria-label={`Open exercise: ${item.title}`}
                      href={item.href}
                      className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#c15f3c] underline-offset-4 hover:underline dark:text-[#d97757]"
                    >
                      Open exercise <ArrowRight className="size-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Band 6 (White): Transparent Plans & Pricing Reference */}
      <section
        id="pricing"
        aria-labelledby="pricing-title"
        className="border-t border-[#e8e6dc] bg-white py-16 sm:py-24 dark:border-white/10 dark:bg-[#191816]"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#c15f3c] dark:text-[#d97757]">
                Plans &amp; pricing reference
              </p>
              <h2
                id="pricing-title"
                className="mt-2 font-serif text-3xl font-medium tracking-tight text-[#141413] sm:text-4xl dark:text-[#faf9f5]"
              >
                Which Claude plan includes Cowork?
              </h2>
              <p className="mt-2 text-sm leading-relaxed opacity-70">
                Independent summary of Anthropic’s published tiers (checked Dec 2026). Coworks.dev is free—subscriptions are billed directly by Anthropic.
              </p>
            </div>
            <a
              href="https://claude.com/pricing"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#c15f3c] underline underline-offset-4 dark:text-[#d97757]"
            >
              Official Anthropic pricing <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {plans.map((plan) => (
              <article
                key={plan.name}
                className={`flex flex-col justify-between rounded-2xl border p-6 ${
                  plan.highlight
                    ? "border-[#141413] bg-[#faf9f5] shadow-sm dark:border-[#d97757] dark:bg-[#141413]"
                    : "border-[#e8e6dc] bg-[#faf9f5]/50 dark:border-white/10 dark:bg-[#141413]/70"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-serif text-xl font-medium">{plan.name}</h3>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                        plan.highlight
                          ? "bg-[#d97757] text-[#faf9f5]"
                          : "bg-[#e8e6dc] text-[#141413]/75 dark:bg-white/10 dark:text-[#faf9f5]/75"
                      }`}
                    >
                      {plan.badge}
                    </span>
                  </div>
                  <div className="mt-4 flex items-baseline gap-1.5">
                    <span className="font-serif text-4xl font-medium">{plan.price}</span>
                    <span className="text-xs opacity-65">{plan.period}</span>
                  </div>
                  <p className="mt-2.5 text-sm opacity-75">{plan.summary}</p>
                  <ul className="mt-5 space-y-2.5 border-t border-[#e8e6dc] pt-5 text-sm dark:border-white/10">
                    {plan.items.map((item) => (
                      <li key={item.text} className="flex items-start gap-2">
                        {item.included ? (
                          <Check className="mt-0.5 size-4 shrink-0 text-[#2f6b4f] dark:text-[#86d2aa]" aria-hidden="true" />
                        ) : (
                          <X className="mt-0.5 size-4 shrink-0 opacity-35" aria-hidden="true" />
                        )}
                        <span className={item.included ? "" : "opacity-55"}>{item.text}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href={plan.href}
                  className={`mt-7 inline-flex min-h-10 items-center justify-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition ${
                    plan.highlight
                      ? "bg-[#141413] text-[#faf9f5] hover:bg-[#2c2b29] dark:bg-[#faf9f5] dark:text-[#141413] dark:hover:bg-[#e8e6dc]"
                      : "border border-[#e8e6dc] bg-white hover:border-[#141413]/35 dark:border-white/15 dark:bg-transparent dark:hover:border-white/40"
                  }`}
                >
                  {plan.cta} <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>

          {/* Compact Resource Hub Row */}
          <ul className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {directoryCards.map(({ title, description, href, icon: Icon }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="group block h-full rounded-xl border border-[#e8e6dc] bg-[#faf9f5]/60 p-4 transition hover:border-[#141413]/35 hover:bg-[#faf9f5] dark:border-white/10 dark:bg-[#141413] dark:hover:border-white/30"
                >
                  <Icon className="mb-2 size-4 text-[#c15f3c] dark:text-[#d97757]" aria-hidden="true" />
                  <span className="block text-sm font-semibold group-hover:underline">{title}</span>
                  <span className="mt-1 block text-xs leading-relaxed opacity-70">{description}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Band 7 (Warm Ivory): Clean Accordion FAQ */}
      <section
        id="faq"
        aria-labelledby="faq-title"
        className="border-t border-[#e8e6dc] bg-[#faf9f5] py-16 sm:py-24 dark:border-white/10 dark:bg-[#141413]"
      >
        <FAQJsonLd items={homeFaqs} />
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2
            id="faq-title"
            className="text-center font-serif text-3xl font-medium tracking-tight text-[#141413] sm:text-4xl dark:text-[#faf9f5]"
          >
            Frequently asked questions
          </h2>

          <div className="mt-10 divide-y divide-[#e8e6dc] border-y border-[#e8e6dc] dark:divide-white/10 dark:border-white/10">
            {homeFaqs.map((item, idx) => (
              <details key={item.question} open={idx === 0} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-serif text-lg font-medium text-[#141413] dark:text-[#faf9f5]">
                  <span>{item.question}</span>
                  <ChevronDown
                    className="size-5 shrink-0 opacity-55 transition group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#141413]/75 dark:text-[#faf9f5]/75">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>

          <div className="mt-6 text-center">
            <Link
              href="/docs/faq"
              className="text-sm font-semibold text-[#c15f3c] underline underline-offset-4 dark:text-[#d97757]"
            >
              Read all frequently asked questions →
            </Link>
          </div>
        </div>
      </section>

      {/* Band 8 (Deep Ink #141413): Dramatic Editorial Closing CTA */}
      <section
        id="cta"
        aria-labelledby="closing-cta-title"
        className="bg-[#141413] py-16 text-[#faf9f5] sm:py-24 dark:border-t dark:border-white/10 dark:bg-[#0d0d0c]"
      >
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2
            id="closing-cta-title"
            className="font-serif text-3xl font-medium tracking-tight sm:text-5xl"
          >
            Test Claude Cowork on a verifiable 3-minute exercise
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-[#faf9f5]/75">
            Download our synthetic receipt pack, run the formula-first brief, and check every row against the reference answer key—no account or paywall required.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/docs/receipt-audit"
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#faf9f5] px-6 py-2.5 text-sm font-semibold text-[#141413] transition hover:bg-[#e8e6dc]"
            >
              Try the Receipt Benchmark <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <Link
              href="/docs/setup"
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/25 px-6 py-2.5 text-sm font-semibold text-[#faf9f5] transition hover:border-white/60"
            >
              Open Setup Guide
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
