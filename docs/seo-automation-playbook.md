# Coworks.dev Twice-Daily SEO Audit & Growth Playbook

This runbook governs the automated twice-daily SEO audit & optimization schedule (`0 3,6 * * *` — 03:00 AM and 06:00 AM) for `https://www.coworks.dev` (`/Users/tnt/Documents/Github/100-webs/coworks`).

## Core Principles (Strict Quality Guardrails — 宁缺毋滥)

1. **Zero thin or spammy programmatic pages.** Never bulk-generate low-value pages. If no genuine high-value gap exists in a cycle, optimize existing high-impression/low-CTR pages instead of forcing a new URL. Add at most **1 flagship deep guide** (or **1–2 official/vendor-verified MCP records**) per run.
2. **Strong, original point of view grounded in official sources.** Every guide must take a clear, honest stance (when to use it, when NOT to use it, real tradeoffs, failure modes, and verifiable rubrics) backed by official Anthropic or vendor documentation—never generic AI filler.
3. **Rich multimedia depth (有文档 + 有图片 + 有视频).** Whenever publishing or upgrading a flagship guide, pair:
   - Deep structured documentation (tables, copy-ready briefs, verification checklists, `FAQJsonLd`)
   - Visual illustrations or diagrams (`public/docs/illustrations/` + `src/lib/doc-illustrations.ts`)
   - Real, verified YouTube tutorial walkthroughs linked in `src/lib/videos.ts` (never fabricate YouTube IDs)
4. **Every edit must pass verification before push.**
   - `pnpm library:publish` (whenever `src/data/library/editorial.json` changes)
   - `pnpm test && pnpm exec tsx --test tests/*.test.tsx` (all tests green)
   - `pnpm build` (zero TypeScript or static generation errors)
5. **Auto-deploy & verify live.** Pushing to `origin main` automatically deploys to `https://www.coworks.dev/` via Vercel (`lingxiaoyao/coworks`).

## Twice-Daily Execution Checklist

### Step 1: Audit Google Search Console (`coworks.dev`)
- Open Google Search Console (`sc-domain:coworks.dev`) via `ego-browser`.
- Record 7-day and 28-day Clicks, Impressions, CTR, Average Position, Desktop vs. Mobile split, and Indexed vs. Not Indexed counts in [seo-daily-audit-log.md](seo-daily-audit-log.md).
- Identify:
  - **High-impression / Low-CTR pages** (position 4–12, CTR < 1.5%) -> refine `<title>`, `<meta description>`, Quick Answer, or `FAQJsonLd`.
  - **Rising new queries** without a dedicated section or landing page -> add targeted H2 section, new `/docs/*` guide, or new `/library/resources/*` MCP page.
  - **Cannibalization alerts** -> ensure one clear canonical owner per intent.

### Step 2: Benchmark Against `claudecowork.im`
- Check `https://claudecowork.im/sitemap.xml` for newly published blog posts, scenarios, or official MCP/plugin pages.
- Compare against `coworks.dev` (currently 192 sitemap URLs: 53 guides, 70 reviewed MCPs/plugins, 16 scenarios, 28 video docs).
- Pick at most 1–2 genuinely useful, high-intent gaps where we can publish a sharper, more accurate, verifiable alternative.

### Step 3: Implement, Verify, Deploy & Log
- Apply focused improvements cleanly.
- Run `pnpm test && pnpm exec tsx --test tests/*.test.tsx && pnpm build`.
- Commit and push to `origin main`.
- Append a dated summary entry to [seo-daily-audit-log.md](seo-daily-audit-log.md).
- Always close `ego-browser` taskSpaces with `finish({ keep: [] })` when done.
