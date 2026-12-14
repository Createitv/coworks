---
title: "Claude Cowork Prompt Engineering (2026): Delegation Briefs That Work"
description: "Why chat prompts fail in Claude Cowork and how to write structured delegation briefs with bounded inputs, output schemas, non-goals, and verification checks."
keywords:
  - "Claude Cowork prompt engineering"
  - "Claude Cowork prompts guide"
  - "how to prompt Claude Cowork"
slug: "prompt-engineering"
order: 38
answer: "Prompting Claude Cowork is delegation, not conversation. Replace open-ended chat prompts with a five-part brief: exact source scope, required output format, explicit non-goals, uncertainty rules (leave blanks and flag), and a verification step before any write or send action."
---

Most users bring their Claude Chat habits into Cowork—writing two vague sentences and hoping to iterate back and forth. **In Cowork, vague prompts are expensive**: every wrong assumption triggers extra file reads, wasted tool calls, and blown [usage limits](/docs/usage-limits).

## Chat prompting vs. Cowork delegation briefs

| Element | Standard Chat Prompt | Cowork Delegation Brief |
| --- | --- | --- |
| **Scope** | "Summarize my notes" | "Read only the 6 `.md` files in `/Staging/Q4-Notes`" |
| **Output** | "Make it clean" | "Create `q4-brief.md` with sections: Decisions, Owners, Open Risks, Citations" |
| **Missing data** | Model guesses or smooths over gaps | "Leave missing numbers blank and add `FLAG: MISSING` in `review_note`" |
| **Boundaries** | Unstated | "Do not edit source files, do not send emails, stop for approval before writing to Drive" |
| **Verification** | Visual skim | "List every source file read and confirm row counts match input files" |

## The 5-part Cowork brief template

```text
1. GOAL: [Exact deliverable and decision it supports]
2. APPROVED SOURCES: [Folder path, specific filenames, or named connector queries only]
3. OUTPUT FORMAT: [File type, exact columns or headings, formula rules]
4. BOUNDARIES & UNCERTAINTY:
   - Never fabricate missing values; leave blank and flag with CHECK.
   - Do not modify, move, or delete original files.
   - Draft only; do not send messages or update live records without approval.
5. VERIFICATION CHECKLIST:
   - List all files/sources read, flag duplicates or unreadable items, and reconcile totals.
```

## Three prompt upgrades that immediately improve accuracy

1. **Name the failure mode upfront.** If dates might mix US and EU formats, say "normalize to `YYYY-MM-DD` and flag ambiguous dates."
2. **Ask for a dry-run outline before big outputs.** On decks, bulk file moves, or 30-page reports, ask Cowork to propose the outline or move table first, then approve generation.
3. **Save winning briefs.** Once a prompt works cleanly 3 times, move it into [workspace instructions](/docs/workspace-instructions) or turn it into a [custom skill or plugin](/docs/build-custom-plugin).

Copy tested prompts from our [prompt template library](/docs/templates) or grade your prompt on the [receipt audit benchmark](/docs/receipt-audit).
