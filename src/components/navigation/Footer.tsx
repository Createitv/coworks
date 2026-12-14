'use client';

import Link from "next/link";
import { BrandMark } from "@/components/brand/BrandMark";

const guideLinks = [
  { label: "What is Claude Cowork?", href: "/docs/introduction" },
  { label: "Setup & Missing Tab", href: "/docs/setup" },
  { label: "Plans & Pricing (2026)", href: "/docs/plans-and-pricing" },
  { label: "Cowork vs. Claude Code", href: "/docs/cowork-vs-claude-code" },
  { label: "MCP Servers Guide", href: "/docs/mcp-servers-guide" },
  { label: "Security & Enterprise", href: "/docs/security-and-enterprise" },
];

const resourceLinks = [
  { label: "70 Plugins & MCPs", href: "/library" },
  { label: "53 Written Guides", href: "/docs" },
  { label: "24 Video Walkthroughs", href: "/videos" },
  { label: "Prompt Templates", href: "/docs/templates" },
  { label: "AI Access (/llms.txt)", href: "/ai-guide" },
  { label: "GitHub Templates", href: "https://github.com/Createitv/awesome-claude-cowork" },
];

const siteLinks = [
  { label: "About", href: "/about" },
  { label: "Contact", href: "/connect-me" },
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
];

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-[#e8e6dc] bg-[#faf9f5] text-[#141413] dark:border-white/10 dark:bg-[#141413] dark:text-[#faf9f5]">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-[1.2fr_1fr_1fr_0.7fr]">
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-3">
              <BrandMark className="h-10 w-10 shrink-0" />
              <div>
                <p className="font-serif text-lg font-semibold">Coworks.dev</p>
                <p className="text-[11px] font-medium tracking-[0.18em] uppercase opacity-55">
                  Independent guide
                </p>
              </div>
            </Link>
            <p className="max-w-xs text-sm leading-relaxed opacity-70">
              Ad-free setup guides, verifiable workflow benchmarks, and 70 reviewed MCP connectors for Anthropic’s Claude Cowork.
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] opacity-55">Core Guides</p>
            <ul className="mt-3 space-y-2 text-sm opacity-80">
              {guideLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-[#c15f3c] hover:underline underline-offset-4 dark:hover:text-[#d97757]">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] opacity-55">Library &amp; Tools</p>
            <ul className="mt-3 space-y-2 text-sm opacity-80">
              {resourceLinks.map((link) => (
                <li key={link.href}>
                  {link.href.startsWith("http") ? (
                    <a href={link.href} className="hover:text-[#c15f3c] hover:underline underline-offset-4 dark:hover:text-[#d97757]">
                      {link.label}
                    </a>
                  ) : (
                    <Link href={link.href} className="hover:text-[#c15f3c] hover:underline underline-offset-4 dark:hover:text-[#d97757]">
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] opacity-55">Site</p>
            <ul className="mt-3 space-y-2 text-sm opacity-80">
              {siteLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-[#c15f3c] hover:underline underline-offset-4 dark:hover:text-[#d97757]">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-[#e8e6dc] pt-6 text-xs opacity-60 dark:border-white/10 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} Coworks.dev. All rights reserved.</p>
          <p>Independent community guide — not affiliated with Anthropic.</p>
        </div>
      </div>
    </footer>
  );
}
