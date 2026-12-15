# Coworks.dev Twice-Daily SEO Audit & Growth Playbook

This runbook governs the automated twice-daily SEO audit & optimization schedule (`0 9,21 * * *`) for `https://www.coworks.dev` (`/Users/tnt/Documents/Github/100-webs/coworks`).

## Core Principles (Strict Quality Guardrails)

1. **Zero thin or spammy programmatic pages.** Never bulk-generate hundreds of low-value pages. Add at most **1–2 deeply researched, original guides** or **2–4 reviewed MCP/plugin records** per cycle, only when backed by real search demand (GSC impressions or competitor gap).
2. **Original point of view required.** Every guide must include a clear opinion, concrete failure modes, verifiable steps or rubrics, and internal links to hub pages (`/`, `/docs/introduction`, `/docs/setup`, `/docs/plans-and-pricing`, `/library`).
3. **Every edit must pass verification before push.**
   - `pnpm library:publish` (whenever `src/data/library/editorial.json` changes)
   - `pnpm test && pnpm exec tsx --test tests/*.test.tsx` (all tests green)
   - `pnpm build` (zero TypeScript or static generation errors)
4. **Auto-deploy & verify live.** Pushing to `origin main` automatically deploys to `https://www.coworks.dev/` via Vercel (`lingxiaoyao/coworks`).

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
