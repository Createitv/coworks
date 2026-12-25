"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, FileSpreadsheet, FileText, Plug, CalendarClock } from "lucide-react";

const tabs = [
  {
    id: "excel",
    label: "Build spreadsheets",
    icon: FileSpreadsheet,
    title: "Reconcile receipts into a formula-first Excel workbook",
    summary:
      "Force live SUMIFS formulas instead of hardcoded AI math, and verify duplicates and missing amounts in 30 seconds.",
    prompt: `Use only the 3 files in ~/Cowork-Staging/receipts/.
Create summary-output.xlsx with three tabs:
1. Raw_Data: [record_id, date, vendor, currency, amount, source_file, review_flag]. Leave unreadable amounts blank and flag CHECK_AMOUNT.
2. Summary: live SUMIFS totals grouped by currency (zero hardcoded totals).
3. Checks: count source files, blank amounts, duplicate IDs, and reconcile totals.`,
    outputs: [
      { label: "Raw_Data tab", status: "2 unique receipts · 1 duplicate flagged (cafe-copy.txt)" },
      { label: "Missing amount", status: "office.txt left blank → CHECK_AMOUNT" },
      { label: "Summary formula", status: "=SUMIFS(Raw_Data!E:E, Raw_Data!D:D, \"USD\") → 12.50" },
      { label: "Source files", status: "3 / 3 originals untouched on disk" },
    ],
    href: "/docs/excel-and-spreadsheets",
    cta: "Read Excel & spreadsheets guide",
  },
  {
    id: "reports",
    label: "Schedule reports",
    icon: CalendarClock,
    title: "Deliver a cited Monday status brief on a recurring schedule",
    summary:
      "Verify one manual run first, then schedule Cowork to pull Linear, GitHub, and Slack updates into fixed sections.",
    prompt: `Every Monday at 08:30 local time (America/New_York):
Read completed issues from Linear project "Core Platform" and merged PRs from GitHub over the last 7 days.
Draft a 1-page weekly status brief with sections: Shipped, In Progress, Blockers, and Missing Updates.
Cite exact ticket IDs beside every bullet. Flag gaps instead of guessing.`,
    outputs: [
      { label: "Coverage window", status: "2026-12-07 to 2026-12-14 (America/New_York)" },
      { label: "Verified items", status: "11 shipped tickets with clickable Linear & PR IDs" },
      { label: "Gap detection", status: "2 epics flagged: no update logged this week" },
      { label: "Approval gate", status: "Saved as draft in Notion — never auto-emailed" },
    ],
    href: "/docs/scheduled-tasks",
    cta: "Read scheduled tasks guide",
  },
  {
    id: "pdf",
    label: "Review PDFs in bulk",
    icon: FileText,
    title: "Extract vendor contract clauses with exact page citations",
    summary:
      "Compare 5–15 vendor PDFs across renewal windows, notice periods, and liability caps without silent scan errors.",
    prompt: `Read only the vendor PDFs inside ~/Cowork-Staging/contracts/.
Build a clause matrix CSV with columns:
[vendor, renewal_date, notice_window, liability_cap, source_file, page_number, verbatim_quote, review_note].
If a scanned page is blurry or a clause is absent, leave blank and set review_note = "ATTORNEY_CHECK".`,
    outputs: [
      { label: "Contracts parsed", status: "8 / 8 vendor PDFs accounted for" },
      { label: "Renewal alerts", status: "2 contracts auto-renew within 45 days (cited)" },
      { label: "Scan guardrail", status: "1 scanned addendum flagged ATTORNEY_CHECK (p. 14)" },
      { label: "Auditability", status: "Every cell links to source_file + page_number" },
    ],
    href: "/docs/pdf-workflows",
    cta: "Read PDF workflows guide",
  },
  {
    id: "mcp",
    label: "Audit MCP connectors",
    icon: Plug,
    title: "Roll out Notion, HubSpot, and GA4 MCPs with read-only checks",
    summary:
      "Follow the 3-connector rule to keep token burn low and verify account scope before enabling any write action.",
    prompt: `Active connectors (3 max): Google Analytics MCP, HubSpot MCP, Notion MCP.
Step 1 (Read-only verification):
- Fetch last 28 days of organic sessions from GA4 property "Coworks".
- Pull 5 open Q4 pipeline deals from HubSpot (no edits).
- Output a cited comparison table before proposing any Notion page update.`,
    outputs: [
      { label: "Connector scope", status: "3 / 3 read-only smoke tests passed" },
      { label: "Token hygiene", status: "Disabled 6 idle connectors → 54% lower context load" },
      { label: "Write safety", status: "Zero CRM or wiki mutations until human approval" },
      { label: "Catalog reference", status: "84 reviewed MCPs with permissions & risks" },
    ],
    href: "/docs/mcp-servers-guide",
    cta: "Read MCP servers guide",
  },
] as const;

export function WorkflowShowcase() {
  const [activeId, setActiveId] = useState<(typeof tabs)[number]["id"]>("excel");
  const active = tabs.find((t) => t.id === activeId) ?? tabs[0];

  return (
    <div className="mt-8">
      <div
        role="tablist"
        aria-label="Example Claude Cowork workflows"
        className="flex flex-wrap justify-center gap-2"
      >
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isSelected = tab.id === activeId;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveId(tab.id)}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition ${
                isSelected
                  ? "bg-[#141413] text-[#faf9f5] shadow-xs dark:bg-[#faf9f5] dark:text-[#141413]"
                  : "border border-[#e8e6dc] bg-white text-[#141413]/80 hover:border-[#141413]/35 dark:border-white/15 dark:bg-[#1c1b19] dark:text-[#faf9f5]/80 dark:hover:border-white/40"
              }`}
            >
              <Icon className="size-4" aria-hidden="true" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-6 overflow-hidden rounded-[1.75rem] border border-[#e8e6dc] bg-white shadow-sm dark:border-white/10 dark:bg-[#1c1b19]">
        <div className="border-b border-[#e8e6dc] px-6 py-5 sm:px-8 dark:border-white/10">
          <h3 className="font-serif text-xl font-semibold text-[#141413] sm:text-2xl dark:text-[#faf9f5]">
            {active.title}
          </h3>
          <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-[#141413]/70 dark:text-[#faf9f5]/70">
            {active.summary}
          </p>
        </div>

        <div className="grid divide-y divide-[#e8e6dc] lg:grid-cols-2 lg:divide-x lg:divide-y-0 dark:divide-white/10">
          <div className="bg-[#faf9f5]/70 p-6 sm:p-8 dark:bg-[#161513]">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#c15f3c] dark:text-[#d97757]">
              Delegation Prompt
            </p>
            <pre className="mt-3 overflow-x-auto whitespace-pre-wrap rounded-xl border border-[#e8e6dc] bg-white p-4 font-mono text-xs leading-relaxed text-[#141413]/85 sm:text-[13px] dark:border-white/10 dark:bg-[#141413] dark:text-[#faf9f5]/85">
              {active.prompt}
            </pre>
          </div>

          <div className="flex flex-col justify-between p-6 sm:p-8">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#2f6b4f] dark:text-[#86d2aa]">
                Verifiable Deliverable &amp; Checks
              </p>
              <ul className="mt-3 space-y-3">
                {active.outputs.map((row) => (
                  <li
                    key={row.label}
                    className="flex items-start gap-2.5 rounded-xl border border-[#e8e6dc] bg-[#faf9f5]/60 px-3.5 py-2.5 text-sm dark:border-white/10 dark:bg-[#161513]"
                  >
                    <CheckCircle2
                      className="mt-0.5 size-4 shrink-0 text-[#2f6b4f] dark:text-[#86d2aa]"
                      aria-hidden="true"
                    />
                    <div>
                      <span className="font-semibold text-[#141413] dark:text-[#faf9f5]">
                        {row.label}:{" "}
                      </span>
                      <span className="text-[#141413]/75 dark:text-[#faf9f5]/75">{row.status}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-[#e8e6dc] pt-4 dark:border-white/10">
              <span className="text-xs text-[#141413]/55 dark:text-[#faf9f5]/55">
                Reproducible workflow pattern
              </span>
              <Link
                href={active.href}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#c15f3c] underline-offset-4 hover:underline dark:text-[#d97757]"
              >
                {active.cta} <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
