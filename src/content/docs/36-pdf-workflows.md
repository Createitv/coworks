---
title: "Claude Cowork PDF Workflows (2026): Batch Extraction & Review Rules"
description: "How to extract structured tables, summaries, and clauses from PDFs with Claude Cowork—handling digital vs. scanned PDFs with page citations and review flags."
keywords:
  - "Claude Cowork PDF"
  - "extract data from PDF Claude Cowork"
  - "Claude Cowork batch PDF"
slug: "pdf-workflows"
order: 36
answer: "Claude Cowork handles batch PDF extraction best when you stage copies in one folder, require source_file and page_number columns on every extracted row, and instruct it to leave blurry or ambiguous scanned fields blank with a review flag instead of guessing."
---

PDFs are the messiest input in everyday office work: some are clean digital exports, others are multi-column vendor statements or crooked phone scans. Treating all PDFs the same is how hallucinated numbers enter your spreadsheets.

## Digital PDFs vs. scanned PDFs: know the difference

| PDF type | Reliability in Cowork | Main failure mode | Required guardrail |
| --- | --- | --- | --- |
| **Digital-text PDFs** (invoices, reports, contracts) | High | Multi-column tables shifting columns or headers repeating across pages | Verify row counts and require `page_number` citations |
| **Scanned / image PDFs** (receipts, signed forms) | Medium | Misread digits (`8` vs `3`, decimal shifts), cropped totals | Require blank + `CHECK_SCAN` flag on low-confidence numbers |
| **Long 50+ page PDFs** | Medium–high | High token burn and skipped footnotes | Split by section or ask for an index/table-of-contents pass first |

## Four high-value PDF workflows for Cowork

1. **Batch invoices & receipts to CSV/Excel:** Extract vendor, invoice ID, date, currency, tax, and total into a formula-checked workbook—see our [Excel & spreadsheets guide](/docs/excel-and-spreadsheets).
2. **Contract & policy clause matrix:** Compare 5–10 vendor PDFs across renewal date, notice period, liability cap, and data-retention terms, with an exact quote and page number for every cell.
3. **Research report synthesis:** Pull key metrics, methodology caveats, and conflicting claims across multiple PDFs into a cited [research brief](/docs/research-brief).
4. **Meeting pre-read packets:** Compress a 40-page board or project PDF into a one-page [meeting brief](/docs/meeting-prep) separating verified facts from open questions.

## Mandatory output columns for trustworthy PDF extraction

Whenever Cowork extracts structured data from PDFs, require these three audit columns alongside your business fields:

- `source_file`: exact PDF filename so you can trace every row back to disk.
- `page_number`: page where the fact or number appeared.
- `review_note`: blank if clean, or an explicit flag (`LOW_CONFIDENCE_OCR`, `MISSING_TOTAL`, `DUPLICATE_FILE`) when human inspection is required.

## Keep batches fast and within limits

Start with **3 to 5 representative PDFs** (including your ugliest scan) before running a folder of 40 files. Once the schema and flags behave reliably, process the rest in batches of 10–15 files to stay well inside [Cowork usage limits](/docs/usage-limits).
