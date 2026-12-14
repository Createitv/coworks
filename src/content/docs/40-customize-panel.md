---
title: "Claude Cowork Customize Panel Guide (2026): Plugins, Skills & Connectors"
description: "How to use the Customize panel in Claude Cowork to enable plugins, connect MCP servers, manage standing instructions, and keep tool clutter under control."
keywords:
  - "Claude Cowork Customize panel"
  - "Claude Cowork settings guide"
  - "manage Claude Cowork plugins"
slug: "customize-panel"
order: 40
answer: "The Customize panel in Claude is where you manage Cowork's connectors, plugins, custom skills, and standing instructions. Keep only the 2–3 connectors needed for your active workflow enabled, audit permissions before installing third-party packages, and verify each change with one read-only test."
---

The **Customize** panel is the control center of Claude Cowork. Misconfiguring it is also the fastest way to slow down tasks—either by leaving too many connectors switched on at once or by mixing conflicting instructions across projects.

## What lives inside the Customize panel

| Section | What it controls | Best-practice rule |
| --- | --- | --- |
| **Connectors / MCP** | Live access to Google Workspace, Microsoft 365, Notion, Linear, HubSpot, etc. | Follow the [3-connector rule](/docs/mcp-servers-guide): keep only active workflow connectors enabled |
| **Plugins** | Bundled workflows (skills + slash commands + connectors) for roles like Finance, Marketing, or Sales | Prefer [Anthropic-published or reviewed plugins](/library); inspect permissions before enabling |
| **Custom Skills** | Reusable Markdown instruction packs and output schemas | Graduate a prompt into a skill only after 5+ successful manual runs—see [build a custom plugin](/docs/build-custom-plugin) |
| **Standing Instructions** | Default tone, formatting rules, and review guardrails | Keep global instructions short and universal (e.g., ISO dates, cite sources, never fabricate blanks) |

## Clean Customize setup in 5 minutes

1. **Audit active connectors.** Disable any MCP server or SaaS connector you have not used in the past 14 days.
2. **Check account identity.** Confirm whether Google Workspace or Microsoft 365 is authenticated to your personal or work account.
3. **Add universal safety rules to standing instructions.** Include two lines: *"Never invent missing numbers—leave blank and flag with CHECK. Always present a preview before sending messages or modifying live records."*
4. **Run a quick smoke test.** Ask Cowork to fetch one known item from an active connector and confirm the response matches reality.

Watch a visual tour in [Claude Cowork settings: permissions, files, and instructions](/videos/claude-cowork-settings-and-permissions) or browse our [reviewed plugin & MCP library](/library).
