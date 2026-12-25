# Coworks.dev Daily SEO Audit Log

Tracks twice-daily (`0 9,21 * * *`) Google Search Console traffic audits, competitor (`claudecowork.im`) gap checks, and shipped SEO improvements.

---

## 2026-12-15 (Baseline After Full Redesign & Expansion)

- **GSC 28-day baseline (2026-11-15 – 2026-12-12 vs. 2026-10-18 – 2026-11-14)**:
  - Clicks: `217` (prev `321`, -32.4%)
  - Impressions: `48,700` (prev `86,700`, -43.8%)
  - CTR: `0.4%` (prev `0.4%`)
  - Avg Position: `12.8` (prev `8.3`; Desktop `11.1`, Mobile `17.7`)
  - Indexed: `100 / 102` old sitemap URLs (50 `/knowledge/*.md` intentionally `noindex`)
  - External backlinks: `15` links across `4` referring domains
- **Major changes shipped & live on `https://www.coworks.dev/`**:
  - Removed all ads (AdSense + `bicea.org` + `ads.txt`) — 0 ad scripts live.
  - Restored homepage head-term focus (`Claude Cowork Guide: Setup, Pricing, Plugins & Workflows (2026)`), redesigned homepage & `/docs` with Anthropic-inspired warm editorial palette (`#FAF9F5` / `#141413` / `#D97757` / `Lora`), original `BrandMark` SVG logo, and interactive 4-tab `WorkflowShowcase`.
  - Expanded sitemap from `102 → 192` independent self-canonical URLs (`53` guides, `70` reviewed MCPs/plugins, `16` scenarios, `28` curated YouTube video docs).
  - Enabled automatic Production deploys on `main` in Vercel (`lingxiaoyao/coworks`).
  - Published white-hat GitHub backlink assets (`Createitv/awesome-claude-cowork` + 2 public Gists) and wired `OrganizationJsonLd.sameAs`.
- **Next run focus**:
  - Monitor GSC re-indexation of the 90 newly added URLs.
  - Track recovery of homepage (`claude cowork`, `open claude cowork`) and CTR lift on `/docs/plans-and-pricing`, `/docs/setup`, `/docs/google-workspace-connector`, `/docs/scheduled-tasks`, and `/docs/comparison`.

---

## 2026-12-25 (GSC + OmniPanel Analytics Audit & Optimization)

- **GSC metrics**:
  - **28-day (2026-11-26 – 2026-12-23)**: Clicks `155`, Impressions `43,200`, CTR `0.4%`, Avg Position `13.8`.
  - **7-day (2026-12-17 – 2026-12-23)**: Clicks `29`, Impressions `9,800`, CTR `0.3%`, Avg Position `11.3` (improved from `13.8`).
  - **Indexing**: `180` indexed (up from `100` on Dec 15), `77` not indexed (`72` intentionally noindexed `/knowledge/*.md`, `4` redirects, `1` 404 at `/month`).
  - **Top CTR bottlenecks**: `/docs/plans-and-pricing` (6,511 imp, 0.3% CTR, pos 7.9; `is claude cowork free` 526 imp / 0 clicks), `/docs/setup` (3,081 imp, 0.3% CTR, pos 10.1), `/docs/google-workspace-connector` (1,525 imp, 0.4% CTR, pos 7.9), `/docs/plugins-and-connectors` (1,396 imp, 0.5% CTR, pos 10.2), `/docs/troubleshooting` (1,363 imp, 0.4% CTR, pos 10.0), `/docs/microsoft-365-connector` (1,282 imp, 0.4% CTR, pos 12.5), plus rising query `google analytics mcp` (393 imp, 0 clicks, pos 23.8).
- **OmniPanel 7-day metrics (since Dec 22 integration)**:
  - `269` UV, `306` PV, `289` sessions, Bounce Rate `91%`, Avg Duration `11s`, `0` frontend errors.
  - Real-user Web Vitals (P75): TTFB `714ms`, FCP `1596ms` (P95 `3368ms`), LCP `899ms`, INP `40ms`, CLS `0.000`.
  - Business Events: `0` (existing `data-track` attributes were not wired to `window.omnipanel.track()`).
- **Optimizations shipped**:
  - Fixed GSC 404 by adding a permanent `301` redirect from `/month` → `/docs/plans-and-pricing` in `next.config.ts`.
  - Eliminated render-blocking Google Fonts `<link>` in `src/app/layout.tsx` by migrating `Lora` to `next/font/google` (`--font-lora`, `display: "swap"`) to improve FCP.
  - Wired `[data-track]` clicks to `window.omnipanel.track()` via `OmniPanelEvents.tsx`, enabled `data-track-outgoing-links="true"`, and added a contextual "Next step" bar inside doc Quick Answer cards to reduce bounce rate.
  - Added `FAQJsonLd` to `/docs/google-workspace-connector`, `/docs/microsoft-365-connector`, `/docs/plugins-and-connectors`, and `/docs/troubleshooting`; sharpened CTR titles/descriptions and expanded `/docs/troubleshooting` depth.
  - Upgraded `google-analytics-mcp` in `src/data/library/editorial.json` (`Google Analytics MCP (GA4)`) for `google analytics mcp` / `ga4 mcp` search intent and republished `public.json`.
