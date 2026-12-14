---
title: "Claude Cowork for PowerPoint & Slides (2026): Outline-First Decks"
description: "How to generate clean PowerPoint (.pptx) decks with Claude Cowork from reports and spreadsheets—without cluttered slides, broken charts, or unverified stats."
keywords:
  - "Claude Cowork PowerPoint"
  - "Claude Cowork slides"
  - "Claude Cowork PPTX"
slug: "powerpoint-and-presentations"
order: 48
answer: "Never ask Claude Cowork to jump straight from a raw report to a finished PowerPoint file. Require a two-step workflow: first approve a slide-by-slide narrative outline with exact numbers and source citations, then generate the .pptx file with strict word limits per slide."
---

AI-generated slide decks usually fail in the exact same way: 120-word paragraphs crammed onto every slide, decorative bullet lists that hide the actual decision, and numbers copied without caveats. **The fix is forcing an outline-and-citation gate before a single `.pptx` slide is created.**

## The two-step outline-first slide workflow

| Phase | What Cowork outputs | What you check in 3 minutes |
| --- | --- | --- |
| **Phase 1: Slide outline (Markdown)** | Slide title (takeaway headline), 3 short bullets max, 1 chart/table spec, and exact source citation per number | Confirm the narrative arc, cut filler slides, and verify every metric against your [verified spreadsheet](/docs/excel-and-spreadsheets) |
| **Phase 2: Deck build (`.pptx`)** | Clean PowerPoint file matching your approved outline + speaker notes carrying caveats and citations | Inspect text overflow, chart axis labels, and visual spacing before presenting |

## Copy-ready PowerPoint prompt guardrails

```text
Step 1 (Outline only — do NOT generate .pptx yet):
Read only the approved report and verified summary spreadsheet in this folder.
Propose a 10-slide executive deck outline for [Audience] to decide [Decision].
Rules:
- Every slide title must be a complete takeaway sentence (max 12 words).
- Max 3 bullets per slide, max 12 words per bullet.
- Put every number's source filename and caveat in Speaker Notes.
Wait for my approval before building the .pptx file.
```

See our end-to-end walkthrough in [turn a report into slides](/docs/report-to-slides) and watch [Excel to PowerPoint with Claude Cowork](/videos/claude-cowork-excel-to-powerpoint).
