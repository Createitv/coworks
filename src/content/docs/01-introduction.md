---
title: "What Is Claude Cowork? Examples and How It Works"
description: "Claude Cowork can turn a folder of receipts into a spreadsheet. See how it works, when to use Chat or Claude Code, and how to check the result."
keywords:
  - "what is Claude Cowork"
  - "Claude Cowork"
  - "Claude Cowork capabilities"
  - "what can Claude Cowork do"
slug: "introduction"
order: 1
answer: "Claude Cowork is a feature of Claude that carries out multi-step tasks using files and apps you authorize. You describe the result you need, Claude works through the steps, and you review the output."
---

For example, ask Cowork to create an expense report from a copy of your receipts. Request one row per receipt, a source filename for each row and a separate list of unreadable amounts. Count the rows and exceptions against the original files before approving the total.

Check [which plans include Cowork](/docs/plans-and-pricing) or [open Claude Cowork](/docs/setup#start) to try it.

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
