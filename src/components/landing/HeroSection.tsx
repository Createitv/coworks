import { ArrowRight, CheckCircle2, Layers, MonitorSmartphone, Sparkles } from "lucide-react";
import Link from "next/link";
import { WorkflowShowcase } from "./WorkflowShowcase";

const stats = [
  { icon: Sparkles, label: "Included with Pro ($20/mo) & Max" },
  { icon: MonitorSmartphone, label: "macOS, Windows, Web & Mobile" },
  { icon: Layers, label: "53 Guides · 70 Reviewed MCPs · 16 Scenarios" },
  { icon: CheckCircle2, label: "100% Free & Ad-Free Independent Hub" },
];

export function HeroSection() {
  return (
    <section
      id="overview"
      aria-labelledby="home-title"
      className="bg-[#faf9f5] pb-16 pt-12 sm:pb-24 sm:pt-16 lg:pt-20 dark:bg-[#141413]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#e8e6dc] bg-white px-3.5 py-1 text-xs font-medium text-[#141413]/75 shadow-2xs dark:border-white/15 dark:bg-[#1c1b19] dark:text-[#faf9f5]/80">
            <span className="size-1.5 rounded-full bg-[#d97757]" aria-hidden="true" />
            Independent Claude Cowork Resource Hub · Updated Dec 2026
          </div>

          <h1
            id="home-title"
            className="mt-6 font-serif text-[clamp(2.6rem,6vw,4.5rem)] font-medium leading-[1.05] tracking-[-0.025em] text-[#141413] dark:text-[#faf9f5]"
          >
            The practical guide behind your best Claude Cowork workflows
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#141413]/70 sm:text-lg dark:text-[#faf9f5]/70">
            Give Claude Cowork a clear brief, approved folders, and scoped MCP connectors—then verify
            every spreadsheet, deck, and report with checkable answer keys.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/docs/setup"
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#141413] px-6 py-2.5 text-sm font-semibold text-[#faf9f5] transition hover:bg-[#2c2b29] focus-visible:outline-2 focus-visible:outline-offset-4 dark:bg-[#faf9f5] dark:text-[#141413] dark:hover:bg-[#e8e6dc]"
            >
              Start the Setup Guide <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <Link
              href="/library"
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#e8e6dc] bg-white px-6 py-2.5 text-sm font-semibold text-[#141413] transition hover:border-[#141413]/35 focus-visible:outline-2 focus-visible:outline-offset-4 dark:border-white/15 dark:bg-[#1c1b19] dark:text-[#faf9f5] dark:hover:border-white/40"
            >
              Browse 70 Plugins &amp; MCPs
            </Link>
          </div>

          <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5 text-xs font-medium text-[#141413]/65 sm:text-sm dark:text-[#faf9f5]/65">
            {stats.map(({ icon: Icon, label }) => (
              <li key={label} className="inline-flex items-center gap-1.5">
                <Icon className="size-4 shrink-0 text-[#c15f3c] dark:text-[#d97757]" aria-hidden="true" />
                <span>{label}</span>
              </li>
            ))}
          </ul>
        </div>

        <WorkflowShowcase />
      </div>
    </section>
  );
}
