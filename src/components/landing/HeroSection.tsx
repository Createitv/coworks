import { ArrowRight, CheckCircle2, Layers, MonitorSmartphone, Sparkles } from "lucide-react";
import Link from "next/link";
import { WorkflowShowcase } from "./WorkflowShowcase";

const stats = [
  { icon: Sparkles, label: "Paid plans from $20/month (monthly billing)" },
  { icon: MonitorSmartphone, label: "macOS, Windows, Web & Mobile" },
  { icon: Layers, label: "53 Guides · 72 Reviewed MCPs · 16 Scenarios" },
  { icon: CheckCircle2, label: "Free independent guides" },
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
            Claude Cowork Guide
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#141413]/70 sm:text-lg dark:text-[#faf9f5]/70">
            To open Claude Cowork, sign in to{" "}
            <a href="https://claude.ai/" data-track="home_open_claude" className="underline underline-offset-4">Claude</a>{" "}
            on a paid plan. Choose Cowork in the message box, or describe your task directly if Chat and Cowork are combined.
          </p>

          <p className="mt-4 flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm underline underline-offset-4">
            <Link data-track="home_intro_click" href="/docs/introduction">What is Claude Cowork?</Link>
            <Link data-track="home_pricing_click" href="/docs/plans-and-pricing">Claude Cowork pricing</Link>
            <Link href="/docs">Browse all guides</Link>
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              data-track="home_setup_click" href="/docs/setup#start"
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#141413] px-6 py-2.5 text-sm font-semibold text-[#faf9f5] transition hover:bg-[#2c2b29] focus-visible:outline-2 focus-visible:outline-offset-4 dark:bg-[#faf9f5] dark:text-[#141413] dark:hover:bg-[#e8e6dc]"
            >
              How to Open Claude Cowork <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <Link
              data-track="home_library_click" href="/library"
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#e8e6dc] bg-white px-6 py-2.5 text-sm font-semibold text-[#141413] transition hover:border-[#141413]/35 focus-visible:outline-2 focus-visible:outline-offset-4 dark:border-white/15 dark:bg-[#1c1b19] dark:text-[#faf9f5] dark:hover:border-white/40"
            >
              Browse 72 Plugins &amp; MCPs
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
