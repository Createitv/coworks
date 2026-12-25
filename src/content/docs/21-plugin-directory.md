---
title: "Claude Cowork Plugin Directory (2026): Official Plugins, Claude Design & Starter Tasks"
description: "Browse all official Claude Cowork plugins—including Claude Design, Knowledge Work, Financial Services, HR, Engineering, and Partner plugins—with starter tests."
keywords:
  - "Claude Cowork plugins"
  - "Claude Cowork plugin directory"
  - "Claude Design plugin"
  - "official Claude plugins 2026"
slug: "plugin-directory"
order: 21
answer: "Start from Anthropic’s official plugin marketplace or knowledge-work repository. Pick the plugin that matches a verifiable deliverable—such as Productivity, Finance, Legal, HR, Engineering, or Claude Design—inspect its connectors, and run a synthetic starter test before connecting a live workspace."
---

## Featured 2026 plugin groups

Anthropic organizes Cowork plugins around domain packages that bundle reusable **skills**, **slash commands**, and **connectors** into one installable unit:

| Plugin group | Representative plugins | Best first verifiable deliverable |
| --- | --- | --- |
| **Design & Prototyping** | **Claude Design** (Anthropic Labs text-to-prototype) | Generate a single landing-page wireframe or interactive HTML prototype from a written product brief |
| **Core Knowledge Work** | Productivity, Enterprise Search, Marketing, Sales, Product Management, Customer Support | Turn 3 mock notes into a cited action table or account brief |
| **Financial Services & Legal** | Finance, Financial Analysis, Legal clause review | Reconcile two synthetic tables with live formulas or flag missing contract clauses |
| **HR & Engineering** | Human Resources, Engineering, Design | Screen 3 anonymized resumes against a rubric or summarize a test PR/incident log |
| **Partner & Ecosystem** | Workspace connectors (Google Workspace, Microsoft 365, Slack, Linear, Jira, HubSpot) | Read one known record by exact title and date before enabling write actions |

## Official Knowledge Work Plugins (with starter tests)

This curated selection comes from Anthropic’s [knowledge-work plugin repository](https://github.com/anthropics/knowledge-work-plugins). Source availability does not establish what your organization permits you to install or connect.

| Plugin source | First task | What to check |
| --- | --- | --- |
| [Productivity](https://github.com/anthropics/knowledge-work-plugins/tree/main/productivity) | Turn a sample meeting note into an action list | Separate decisions from tasks; leave unknown owners blank |
| [Enterprise search](https://github.com/anthropics/knowledge-work-plugins/tree/main/enterprise-search) | Locate one known policy note in an approved test space | Open the exact citation and verify the workspace |
| [Sales](https://github.com/anthropics/knowledge-work-plugins/tree/main/sales) | Prepare a fictional account brief | Check company names and dates; leave outreach as a draft |
| [Marketing](https://github.com/anthropics/knowledge-work-plugins/tree/main/marketing) | Turn a brief into two headline options | Check audience, approved claims, and brand terms |
| [Customer support](https://github.com/anthropics/knowledge-work-plugins/tree/main/customer-support) | Triage three mock tickets | Check routing and escalation against an answer key |
| [Product management](https://github.com/anthropics/knowledge-work-plugins/tree/main/product-management) | Summarize three mock interview notes | Keep direct evidence separate from inferred priorities |
| [Data](https://github.com/anthropics/knowledge-work-plugins/tree/main/data) | Summarize a synthetic dataset | Recompute totals, confirm units, and review missing fields |
| [Finance](https://github.com/anthropics/knowledge-work-plugins/tree/main/finance) | Reconcile two toy tables | Confirm differences and currency using source rows |
| [Legal](https://github.com/anthropics/knowledge-work-plugins/tree/main/legal) | Locate clauses in a fictional agreement | Check exact clauses against the source and route for review |

## Enterprise plugin management

On Team and Enterprise plans, workspace owners can govern which plugins and private marketplaces are enabled for each group. Before rolling out a plugin across a department, confirm connector scopes, data retention policy, and whether write actions require per-run user approval (see [security and enterprise controls](/docs/security-and-enterprise)).

## Review access before you install

1. Open the [official marketplace](https://claude.com/plugins) (or **Customize -> Plugins -> Discover** inside Claude) and check what your workspace allows.
2. Inspect the instructions, commands, and connector settings. A plugin bundles capabilities; the account used to connect an app still determines access.
3. Run one task in a test workspace and compare its output against an expected result. Expand the scope only after that passes.

Browse all 84 reviewed plugins, skills, and MCP servers in the [Coworks.dev Resource Library](/library), read our dedicated [Claude Design guide](/docs/claude-design), or follow [Anthropic’s plugin setup guidance](https://support.claude.com/en/articles/13837440-use-plugins-in-claude) and our [connector checklist](/docs/connector-checklist) for read-only validation.
