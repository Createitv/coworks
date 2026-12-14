---
title: "Claude Cowork Memory & Context Persistence (2026): How It Works"
description: "How memory, workspace instructions, and CLAUDE.md work in Claude Cowork—plus how to keep persistent context accurate without bloating token usage."
keywords:
  - "Claude Cowork memory"
  - "Claude mem"
  - "Claude Cowork persistent context"
slug: "claude-cowork-memory"
order: 46
answer: "Claude Cowork does not magically remember every past file safely across sessions. Combine short standing instructions, a structured project context file (such as CLAUDE.md or a workspace brief), and explicit session handoff notes—while keeping persistent memory under 100 lines to avoid silent token burn."
---

One of the fastest-growing search topics around Claude is persistent memory ("how do I stop repeating my rules every time I open Cowork?"). **The trap is dumping everything into global memory**: bloated memory files silently consume your [usage limits](/docs/usage-limits) on every turn and cause stale rules from old projects to pollute new deliverables.

## Three layers of memory in Claude Cowork

| Layer | Where it lives | What belongs here | What does NOT belong here |
| --- | --- | --- | --- |
| **1. Standing instructions** | Claude [Customize panel](/docs/customize-panel) | Universal formatting & safety rules (ISO dates, cite sources, never invent blanks) | Client-specific facts or one-off project data |
| **2. Project context file** | A `PROJECT_BRIEF.md` or `CLAUDE.md` inside your staging folder | Glossary, KPI definitions, audience, approved tone, output schema for *one* workflow | Raw logs, 50-page transcripts, or outdated drafts |
| **3. Session handoff note** | A 10-line summary saved at the end of a long run | Completed steps, verified decisions, and exact next step for a fresh session | Full intermediate tool outputs |

## The 100-line memory hygiene rule

Keep any persistent instruction or memory file **under 100 lines** and review it once a month:

1. **Separate stable facts from temporary tasks.** Delete completed sprint goals or last quarter's dates so Cowork never cites them by mistake.
2. **Version-control your rules.** Keep `CLAUDE.md` or `workspace-brief.md` as a plain Markdown file you can diff and roll back.
3. **Never store secrets or credentials in memory files.** Use official OAuth or scoped [MCP connectors](/docs/mcp-servers-guide) instead.

Explore our [workspace instructions guide](/docs/workspace-instructions), [CLAUDE.md Management](/library/resources/claude-md-management), and [Knowledge Graph Memory MCP](/library/resources/memory-mcp).
