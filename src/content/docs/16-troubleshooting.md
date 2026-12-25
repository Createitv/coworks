---
title: "Claude Cowork Not Working? Fix Missing Tab, Files & Connectors"
description: "Step-by-step fixes when Claude Cowork is missing, cannot read local folders, fails on Google/M365 connectors, hits usage limits, or produces incomplete outputs."
keywords:
  - "Claude Cowork not working"
  - "Claude Cowork troubleshooting"
  - "Claude Cowork missing tab"
  - "Claude Cowork cannot read local files"
slug: "troubleshooting"
order: 16
answer: "First identify whether the failure is feature availability, folder access, connector access, or the task itself. Reproduce it with one known sample before changing settings or broadening permissions."
---

## Quick symptom-to-fix table

Start with the symptom you can reproduce. Use one synthetic input so you can distinguish an access problem from a problem with a particular file or prompt.

| Symptom | First check | How to confirm |
| --- | --- | --- |
| Cowork tab is missing | Check the account, workspace, and whether the interface combines chat and Cowork | Follow the [missing tab checklist](/docs/setup#missing-cowork) |
| Claude cannot see a local file | Check the connected folder and whether Claude Desktop can reach it | Ask Claude to read one known text file in the approved folder |
| A connected service returns no data | Check the account and its direct access to one test item | Run the [connector checklist](/docs/connector-checklist) |
| A scheduled task seems late | Open its run history and check the time zone | Follow the [scheduled task checklist](/docs/scheduled-tasks) |
| Task stops early or hits limits | Check session length, folder size, and active connectors | Apply the [usage limits checklist](/docs/usage-limits) |
| Output is incomplete | Check whether the prompt specifies required fields and what to do when a value is missing | Compare a run with the [receipt reference files](/docs/receipt-audit) |

## Fix 1: Missing Cowork tab or access error

- **Check the unified UI.** If Chat and Cowork are combined on your account, there is no separate Cowork tab—describe the multi-step deliverable directly in the main prompt box.
- **Check your active workspace and plan.** Claude Free does not include Cowork. Confirm you are signed into the paid Pro, Max, Team, or Enterprise account (see [plans and pricing](/docs/plans-and-pricing)).
- **Update Claude Desktop.** Local folder and computer-use workflows require a current [Claude Desktop build](/docs/download-and-platforms).

## Fix 2: Local files not found or unreadable

- **Avoid cloud-only stubs.** Folders inside OneDrive, iCloud Drive, or Dropbox often contain online-only placeholders. Copy 3–5 test files into a plain local staging folder (for example, `~/Documents/cowork-staging`).
- **Verify permissions in the current session.** Re-select the folder from Claude Desktop and ask Claude to list filenames before running the full brief.
- **Check sandbox errors.** If a script or file conversion fails inside the container, follow [sandbox troubleshooting](/docs/sandbox-troubleshooting).

## Fix 3: Google Workspace, Microsoft 365, or MCP connector returns nothing

- **Verify direct human access.** Confirm the connected account can open the exact email, calendar event, or document directly in the source app.
- **Check admin consent.** Work accounts frequently require both an IT/workspace admin approval and Claude organization enablement (see [Google Workspace](/docs/google-workspace-connector) and [Microsoft 365](/docs/microsoft-365-connector)).
- **Reduce active connectors.** Keep at most 2–3 connectors active per workflow so Claude picks the right tool cleanly.

If the issue persists, record the device, workspace, steps, and exact error before contacting [Claude support](https://support.claude.com/). Use synthetic inputs or redact private details in any examples.
