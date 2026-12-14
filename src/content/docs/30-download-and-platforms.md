---
title: "Claude Cowork Download & Platforms (2026): Mac, Windows & Web"
description: "How to download Claude Cowork via Claude Desktop on macOS and Windows, what works on web and mobile, and how to avoid cloud-sync folder errors."
keywords:
  - "Claude Cowork download"
  - "Claude Cowork Windows"
  - "Claude Cowork Mac"
  - "Claude Cowork Desktop"
slug: "download-and-platforms"
order: 30
answer: "There is no separate standalone Cowork installer—download the official Claude Desktop app for macOS or Windows and sign in with an eligible paid Claude plan. Use Claude Desktop whenever a task needs local folders or computer use; use Web or Mobile for cloud and connector-only tasks where supported."
---

A common mistake is searching for a separate "Claude Cowork installer." **Cowork is built into Claude**—specifically the official [Claude Desktop app](https://claude.com/download) for local file workflows, plus web and mobile where Anthropic enables cloud tasks for your plan.

## Platform capability matrix

| Platform | Best for | Local folder access | Cloud connectors (Gmail, M365, MCP) | Notes to check |
| --- | --- | --- | --- | --- |
| **Claude Desktop (macOS)** | Local file batches, PDFs, spreadsheets, computer use | Yes (opt-in folders) | Yes | Keep Desktop running during active local tasks |
| **Claude Desktop (Windows)** | Local file batches, Office docs, folder cleanup | Yes (opt-in folders) | Yes | Avoid syncing-only OneDrive stubs (see below) |
| **Claude Web (`claude.ai`)** | Cloud briefs, connector workflows, quick setup | No direct disk access | Yes | Good when work lives in Drive, M365, or Slack |
| **Claude Mobile** | Checking status, handing off tasks via Dispatch | No direct disk access | Depends on plan/session | Check [Dispatch guidance](/docs/dispatch) for handoff limits |

Always confirm current OS and plan support on Anthropic's [official platform availability table](https://support.claude.com/en/articles/15520349-use-claude-cowork-on-web-desktop-and-mobile).

## Safe installation checklist (macOS & Windows)

1. **Download only from `claude.com/download`.** Never install third-party wrappers claiming to be a standalone Cowork app.
2. **Sign in to the exact paid account** that has Cowork enabled (personal Pro/Max vs. work Team/Enterprise).
3. **Update to the latest Desktop build.** Older Desktop versions often hide the unified Cowork experience or fail to mount local folders cleanly.
4. **Create a dedicated staging folder** (for example, `~/Cowork-Staging/test-run`) and place *copies* of 3–5 files inside it before granting folder access.

## The #1 Windows & macOS gotcha: cloud-synced placeholder files

Most "Cowork cannot read my file" reports on Windows and Mac have nothing to do with Claude itself—they happen because the connected folder sits inside **OneDrive Files On-Demand**, **iCloud Drive Optimize Storage**, or **Dropbox Smart Sync**, where files are online-only stubs rather than real bytes on disk.

- **On Windows:** Right-click your working folder and choose **Always keep on this device**, or copy the inputs to a plain local folder like `C:\Users\<you>\Cowork-Staging\`.
- **On macOS:** Copy inputs out of iCloud-managed `Desktop`/`Documents` into a local folder outside iCloud sync before starting a large batch.

## Next steps after installing

- Cannot see the Cowork tab after signing in? Follow the [missing Cowork tab checklist](/docs/setup#missing-cowork).
- Want to verify your installation in 3 minutes? Run the [receipt audit exercise](/docs/receipt-audit) with our sample input files and answer key.
- Comparing which subscription covers your devices? Check [plans and pricing](/docs/plans-and-pricing).
