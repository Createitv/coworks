import { ArrowRight, CheckCircle2, Layers, MonitorSmartphone, Sparkles } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const highlights = [
  { icon: Sparkles, label: "Included with Claude Pro ($20/mo) & Max" },
  { icon: MonitorSmartphone, label: "macOS, Windows & Web" },
  { icon: Layers, label: "53 Guides · 70 Reviewed MCPs & Plugins" },
];

export function HeroSection() {
  return (
    <section
      id="overview"
      aria-labelledby="home-title"
      className="relative overflow-hidden rounded-[2rem] border border-black/10 bg-gradient-to-br from-[#faf8f3] via-[#fffdf8] to-[#f4ece0] p-6 shadow-sm sm:p-9 lg:p-12 dark:border-white/10 dark:from-[#161310] dark:via-[#12100e] dark:to-[#1a140f]"
    >
      <div className="grid items-center gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-[#c2633b]/25 bg-[#c2633b]/10 px-3.5 py-1 text-xs font-semibold tracking-wide text-[#9a4420] dark:border-[#e69a74]/30 dark:bg-[#c2633b]/20 dark:text-[#f3b695]">
            <span className="size-1.5 rounded-full bg-[#c2633b] dark:bg-[#f3b695]" aria-hidden="true" />
            Independent Claude Cowork Guide · Updated Dec 2026
          </div>

          <h1
            id="home-title"
            className="mt-4 font-serif text-[clamp(2.35rem,5.4vw,3.9rem)] font-semibold leading-[1.06] tracking-[-0.025em] text-[#1c1917] dark:text-[#faf8f5]"
          >
            Master Claude Cowork with Verifiable Workflows
          </h1>

          <p className="mt-4 max-w-[54ch] text-base leading-relaxed text-black/75 sm:text-lg dark:text-white/75">
            The independent, ad-free guide to Anthropic’s agentic desktop &amp; workspace assistant.
            Compare plans, connect local folders and MCP servers safely, and benchmark real outputs
            using reproducible sample files.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link
              href="/docs/setup"
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#c2633b] px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#a9502b] focus-visible:outline-2 focus-visible:outline-offset-4 dark:bg-[#d97745] dark:text-[#14100d] dark:hover:bg-[#e58958]"
            >
              Get Started Guide <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <Link
              href="/docs/introduction"
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-black/20 bg-white/70 px-5 py-2.5 text-sm font-semibold text-[#1c1917] transition hover:border-black/45 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 dark:border-white/20 dark:bg-white/5 dark:text-white dark:hover:border-white/45 dark:hover:bg-white/10"
            >
              What is Claude Cowork?
            </Link>
            <Link
              href="/library"
              className="inline-flex min-h-11 items-center gap-1.5 px-2 py-2 text-sm font-semibold text-[#9a4420] underline-offset-4 hover:underline dark:text-[#f3b695]"
            >
              Browse 70 Plugins &amp; MCPs
            </Link>
          </div>

          <ul className="mt-7 flex flex-wrap gap-x-5 gap-y-2.5 border-t border-black/10 pt-5 text-xs font-medium text-black/70 sm:text-sm dark:border-white/10 dark:text-white/70">
            {highlights.map(({ icon: Icon, label }) => (
              <li key={label} className="inline-flex items-center gap-2">
                <Icon className="size-4 shrink-0 text-[#c2633b] dark:text-[#f3b695]" aria-hidden="true" />
                <span>{label}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-3">
          <figure className="overflow-hidden rounded-2xl border border-black/10 bg-[#fff5e4] shadow-sm dark:border-white/15 dark:bg-[#211912]">
            <Image
              src="/docs/illustrations/how-it-works.webp"
              alt="A task brief and source files go into Claude Cowork, and a person reviews the finished deliverable."
              width={1200}
              height={800}
              sizes="(min-width: 1152px) 440px, (min-width: 1024px) 40vw, (min-width: 640px) 86vw, 86vw"
              preload
              className="h-auto w-full"
            />
            <figcaption className="flex items-start gap-2.5 border-t border-black/10 bg-white/80 px-4 py-3 text-xs leading-relaxed text-[#4f3a2a] sm:text-sm dark:border-white/10 dark:bg-black/30 dark:text-[#eed4ac]">
              <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#2f6b4f] dark:text-[#86d2aa]" aria-hidden="true" />
              <span>
                Give Cowork a bounded brief and approved files. Verify formulas, citations, and
                flags before acting on the output.
              </span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
