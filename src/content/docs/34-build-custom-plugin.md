---
title: "How to Build a Claude Cowork Plugin & Custom Skill (2026 Guide)"
description: "Step-by-step guide to building custom Claude Cowork skills and plugins: when to start with Markdown instructions, folder layout, permissions, and safe testing."
keywords:
  - "how to build a Claude Cowork plugin"
  - "Claude Cowork custom plugin"
  - "Claude Cowork skills guide"
slug: "build-custom-plugin"
order: 34
answer: "Do not start by packaging a plugin on day one. Run your workflow 5 times using a plain Markdown instruction file first to uncover real edge cases, then package the proven prompt, slash command, and connector rules into a skill or plugin with an explicit safe-test fixture."
---

Most tutorials jump straight into zipping manifests and writing plugin boilerplate. **In practice, 80% of custom plugins fail because the underlying workflow was never debugged manually first.** A packaged bad prompt just automates the same mistakes faster.

## The three-stage maturity ladder

| Stage | What you build | When it is enough |
| --- | --- | --- |
| **1. Reusable brief** | A plain text/Markdown prompt stored in your [workspace instructions](/docs/workspace-instructions) | Personal workflows you run 1–5 times a month |
| **2. Custom skill** | Structured Markdown instructions + output schema + verification checklist | Repeatable tasks with strict formatting or domain rules |
| **3. Bundled plugin** | Skills + slash commands + connector/MCP configuration packaged for a team | Shared team workflows that need consistent guardrails |

## What belongs inside a reliable Cowork plugin

Before packaging anything, make sure your design specifies all five parts:

1. **Bounded inputs:** Exact file types, folder structure, or connector scopes expected.
2. **Explicit non-goals:** What the plugin must *never* do automatically (e.g., "never send emails, never delete source files, never invent missing numbers").
3. **Deterministic output schema:** Fixed headings, CSV columns, or Excel formula rules so every run is auditable in seconds.
4. **Escalation rules:** What to flag when a source is unreadable, duplicated, or missing—leaving blanks with a review note beats silent guessing.
5. **A synthetic test fixture:** 3–5 small sample files and an expected output so anyone installing the plugin can verify it before touching real data.

## Step-by-step workflow to ship your first plugin

1. **Prove the workflow manually.** Run your task 3–5 times on real (non-sensitive) examples and log every correction you had to make.
2. **Distill corrections into rules.** Turn each manual fix into a concrete instruction (e.g., "group totals by currency instead of summing USD and EUR together").
3. **Separate read and write steps.** Design commands so discovery/drafting runs first and any write action requires explicit user confirmation.
4. **Review official reference plugins.** Inspect Anthropic's open-source [knowledge-work plugins](/docs/plugin-directory) and our [reviewed plugin library](/library) to mirror proven folder layouts and permission scopes.
5. **Upload via Customize and run the fixture.** Install your package from Claude's **Customize** panel, run your synthetic test folder, and verify the output before sharing it with teammates.

## Related guides

- [Plugins, skills, and connectors explained](/docs/plugins-and-connectors)
- [Watch: Build a custom Claude Cowork plugin](/videos/build-claude-cowork-custom-plugin)
- [Browse reviewed plugins and MCP connectors](/library)
