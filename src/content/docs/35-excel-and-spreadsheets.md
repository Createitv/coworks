---
title: "Claude Cowork for Excel & Spreadsheets (2026): Formula-First Workflows"
description: "How to use Claude Cowork with Excel and CSV files without silent math errors: live formula rules, reconciliation check tabs, and reproducible templates."
keywords:
  - "Claude Cowork Excel"
  - "Claude Cowork spreadsheets"
  - "Claude Cowork CSV automation"
slug: "excel-and-spreadsheets"
order: 35
answer: "Never trust hardcoded totals written by an AI model. Instruct Claude Cowork to keep raw extracted rows on one tab, compute every subtotal with live Excel formulas (SUM, SUMIFS, COUNTIF), and include a dedicated Checks tab that flags blanks, duplicates, and reconciliation mismatches."
---

Spreadsheets are one of Claude Cowork's strongest use cases—and one of the easiest places for subtle errors to slip past a busy reviewer. **Our core rule for Cowork + Excel is simple: let Claude extract and structure the data, but force Excel formulas to do 100% of the arithmetic.**

## Why formula-first workbooks beat static outputs

When an LLM types a hardcoded total like `48,210.50`, you have to re-sum the column yourself to trust it. When Cowork builds a workbook using live `SUM`, `SUMIFS`, `COUNTIF`, and `XLOOKUP` formulas—plus an explicit `Checks` tab—you can audit a 500-row workbook in 30 seconds.

## The three-tab workbook structure we recommend

| Tab | Purpose | Verification rule |
| --- | --- | --- |
| **`01_Raw_Data`** | One row per source record (receipt, invoice, deal, SKU) with `source_file` and `status` columns | Every input file appears at least once; unreadable values stay blank |
| **`02_Summary`** | Category, month, or currency rollups built purely with `SUMIFS` / `COUNTIFS` | Zero hardcoded totals; changing one raw cell updates the summary |
| **`03_Checks`** | Automated audit checks: duplicate IDs, missing amounts, currency mismatches, total reconciliation | All check cells must read `OK` or list the exact row needing human review |

## Copy-ready prompt pattern for Excel & CSV tasks

```text
Use only the files inside the connected staging folder.
Create an Excel workbook named summary-output.xlsx with three tabs:
1. Raw_Data: one row per record with columns [record_id, date, vendor, currency, amount, source_file, review_flag].
   - Leave unreadable or missing amounts blank and set review_flag = "CHECK_AMOUNT".
   - Flag duplicate record_ids with review_flag = "DUPLICATE".
2. Summary: total known amounts by currency and category using live SUMIFS formulas only (no hardcoded totals).
3. Checks: count total source files, blank amounts, duplicate rows, and reconcile Summary totals against Raw_Data.
Do not modify or delete any source files.
```

## Common spreadsheet failures (and how to catch them)

- **Mixed currencies summed together:** Always require a separate `currency` column and `SUMIFS` grouped by currency.
- **Locale date flips (`03/04/2026` vs. `04/03/2026`):** Require ISO dates (`YYYY-MM-DD`) and flag ambiguous dates in `review_flag`.
- **Silent row drops on large CSVs:** Require the `Checks` tab to compare input row count against output row count.

## Practice with our verified dataset

Test your Excel/CSV workflow immediately on the [receipt audit exercise](/docs/receipt-audit) (includes synthetic inputs and an exact answer key), or see how to turn a verified spreadsheet into a deck in [turn a report into slides](/docs/report-to-slides).
