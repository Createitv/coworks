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
