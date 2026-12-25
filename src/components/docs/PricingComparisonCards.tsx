import Link from "next/link";
import { Check, Minus, Sparkles } from "lucide-react";

const tiers = [
  {
    name: "Claude Free",
    price: "$0",
    cadence: "/month",
    badge: "No Cowork",
    highlight: false,
    summary: "Standard Claude chat and web tools without Cowork multi-step desktop or cloud delegation.",
    bullets: [
      { included: false, text: "Claude Cowork access" },
      { included: true, text: "Standard Claude chat & uploads" },
      { included: true, text: "Test sample files on Coworks.dev" },
    ],
  },
  {
    name: "Claude Pro",
    price: "$20",
    cadence: "/mo or $200/yr",
    badge: "Lowest entry for Cowork",
    highlight: true,
    summary: "Full Claude Cowork access for individual workflows, local folders, and scheduled tasks.",
    bullets: [
      { included: true, text: "Claude Cowork on web & desktop" },
      { included: true, text: "Local folders, MCPs & connectors" },
      { included: true, text: "Save $40/yr with annual billing" },
    ],
  },
  {
    name: "Claude Max",
    price: "$100",
    cadence: "/month",
    badge: "5× Pro usage",
    highlight: false,
    summary: "Built for daily heavy Cowork runs, large document batches, and multi-connector workflows.",
    bullets: [
      { included: true, text: "Everything in Claude Pro" },
      { included: true, text: "5× higher usage allowance" },
      { included: true, text: "Better headroom for long sessions" },
    ],
  },
  {
    name: "Claude Ultra",
    price: "$200",
    cadence: "/month",
    badge: "Highest individual cap",
    highlight: false,
    summary: "Maximum individual allowance for continuous research, spreadsheet, and slide workflows.",
    bullets: [
      { included: true, text: "Everything in Claude Max" },
      { included: true, text: "Highest individual usage tier" },
      { included: true, text: "Priority capacity for long tasks" },
    ],
  },
] as const;

export function PricingComparisonCards() {
  return (
    <section aria-label="Claude Cowork pricing at a glance" className="mb-8">
      <div className="mb-4 inline-flex flex-wrap items-center gap-2 rounded-full border border-[#d97757]/30 bg-[#d97757]/10 px-3.5 py-1.5 text-xs font-semibold text-[#a84927] dark:border-[#d97757]/35 dark:bg-[#d97757]/15 dark:text-[#f0a58b]">
        <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span>Updated Dec 2026: Claude Pro ($20/month) includes Cowork · Free tier does not</span>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {tiers.map((tier) => (
          <div
            key={tier.name}
            className={`flex flex-col rounded-2xl border p-4 transition ${
              tier.highlight
                ? "border-[#d97757] bg-white shadow-sm ring-1 ring-[#d97757]/25 dark:border-[#d97757] dark:bg-[#1e1c1a]"
                : "border-[#e8e6dc] bg-white/80 dark:border-white/10 dark:bg-[#191816]"
            }`}
          >
            <div className="flex items-start justify-between gap-2">
              <p className="font-serif text-lg font-semibold text-[#141413] dark:text-[#faf9f5]">{tier.name}</p>
              <span
                className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                  tier.highlight
                    ? "bg-[#d97757] text-[#faf9f5]"
                    : "bg-[#e8e6dc]/75 text-[#141413]/75 dark:bg-white/10 dark:text-[#faf9f5]/75"
                }`}
              >
                {tier.badge}
              </span>
            </div>

            <div className="mt-2 flex items-baseline gap-1">
              <span className="font-serif text-3xl font-semibold tracking-tight text-[#141413] dark:text-[#faf9f5]">
                {tier.price}
              </span>
              <span className="text-xs text-[#141413]/60 dark:text-[#faf9f5]/60">{tier.cadence}</span>
            </div>

            <p className="mt-2 text-xs leading-relaxed text-[#141413]/75 dark:text-[#faf9f5]/75">{tier.summary}</p>

            <ul className="mt-3 space-y-1.5 border-t border-[#e8e6dc] pt-3 text-xs dark:border-white/10">
              {tier.bullets.map((bullet) => (
                <li key={bullet.text} className="flex items-center gap-2 text-[#141413]/85 dark:text-[#faf9f5]/85">
                  {bullet.included ? (
                    <Check className="h-3.5 w-3.5 shrink-0 text-[#c15f3c] dark:text-[#d97757]" aria-hidden="true" />
                  ) : (
                    <Minus className="h-3.5 w-3.5 shrink-0 text-[#141413]/40 dark:text-[#faf9f5]/40" aria-hidden="true" />
                  )}
                  <span className={bullet.included ? "" : "opacity-60"}>{bullet.text}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#e8e6dc] bg-white/70 px-4 py-2.5 text-xs text-[#141413]/75 dark:border-white/10 dark:bg-white/5 dark:text-[#faf9f5]/75">
        <span>Team &amp; Enterprise workspaces also include Cowork (check admin web/mobile enablement).</span>
        <Link
          href="/docs/setup#start"
          data-track="pricing_cards_setup_click"
          className="font-semibold text-[#c15f3c] underline underline-offset-4 hover:text-[#a84927] dark:text-[#f0a58b]"
        >
          How to open Cowork →
        </Link>
      </div>
    </section>
  );
}
