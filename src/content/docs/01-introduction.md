---
title: "What Is Claude Cowork? Capabilities, Examples & When to Use It (2026)"
description: "What is Claude Cowork, how it differs from Claude Chat and Claude Code, what files it can deliver, and when to use it—with a reproducible sample workflow."
keywords:
  - "what is Claude Cowork"
  - "Claude Cowork"
  - "Claude Cowork capabilities"
  - "what can Claude Cowork do"
slug: "introduction"
order: 1
answer: "Claude Cowork is Anthropic's multi-step task mode in Claude that turns a written brief and approved files or app connectors into finished deliverables—such as spreadsheets, reports, slides, or organized folders. Use it when a task has multiple steps and a clear output you can verify; skip it for quick one-turn questions or deterministic software engineering."
---

Most explanations of Claude Cowork treat it like "a smarter chat." That framing misses the real shift. **Claude Cowork is a delegation workflow, not a Q&A box**: you give it a bounded brief, approved files or connectors, and explicit review rules, and it plans and executes the intermediate steps until a deliverable is ready for you to check.

## How Claude Cowork differs from Claude Chat and Claude Code

| Surface | Best used for | Primary input | Primary output | How you verify |
| --- | --- | --- | --- | --- |
| **Claude Chat** | Fast thinking, drafting, explaining, one-turn edits | Prompt + pasted snippets or small uploads | Text answer or single artifact | Read the reply directly |
| **Claude Cowork** | Multi-step knowledge work across folders and workplace apps | Connected local folders, Docs/Drive/M365, MCP connectors | Spreadsheets, briefs, decks, move plans, email drafts | Check citations, formulas, and answer keys |
| **Claude Code** | Software engineering inside codebases | Git repositories, terminals, test suites | Code diffs, tests, PRs | Run automated tests and code review |

If you are deciding between Cowork and Claude Code, read the full [Claude Cowork vs. Claude Code guide](/docs/cowork-vs-claude-code).

## What can Claude Cowork actually deliver?

| Input | Multi-step task | Output you can audit |
| --- | --- | --- |
| Receipts or invoices in a staging folder | Extract rows, flag duplicates, leave unreadable values blank | A formula-checked CSV/spreadsheet and exception note |
| Notes, emails, and calendar context | Synthesize decisions, owners, and open questions | A one-page [meeting brief](/docs/meeting-prep) with source links |
| A messy folder with duplicate names | Inspect filenames and dates before moving anything | A dry-run [file organization plan](/docs/file-organization) |
| A long quarterly report | Outline narrative claims with caveats, then build slides | A verified [report-to-slides deck](/docs/report-to-slides) |

Want to verify how Cowork behaves before trusting it with real work? Run the [receipt audit exercise](/docs/receipt-audit): it ships with three synthetic input files and a reference CSV (two distinct receipt IDs, one flagged missing amount, known subtotal USD 12.50) so you can grade the output objectively.

## When NOT to use Claude Cowork (our honest view)

Cowork is impressive, but using it on the wrong job wastes time and usage allowance:

- **Skip it for 30-second questions.** Regular chat is faster and burns far fewer tokens.
- **Skip it for high-volume deterministic automation.** If the exact same API payload needs to move 1,000 times a day with zero judgment, use Make, n8n, or Zapier instead—see [Claude Cowork vs. Make, n8n & Zapier](/docs/cowork-vs-automation-tools).
- **Skip it on live production folders without backups.** Always work on a dedicated staging copy folder first and require approval before moving, deleting, or sending anything.

## Where do you use it and what does it cost?

Anthropic lists Claude Cowork for eligible paid Claude plans (Pro, Max, Team, and Enterprise), depending on platform and workspace settings. Tasks that need direct access to folders on your computer rely on **Claude Desktop** (macOS or Windows), while cloud-only and connector tasks can run on web where enabled.

- [Open Claude Cowork and fix a missing tab](/docs/setup)
- [Download and platform guide (macOS, Windows & Web)](/docs/download-and-platforms)
- [Compare Claude Cowork plans and pricing](/docs/plans-and-pricing)
- [Browse reviewed plugins and MCP connectors](/library)
- [Copy verified prompt templates](/docs/templates)
