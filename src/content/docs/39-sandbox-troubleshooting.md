---
title: "Claude Cowork Sandbox & Folder Troubleshooting Guide (2026)"
description: "Fix Claude Cowork sandbox errors, local folder permission failures, Desktop disconnects, and cloud-sync stub issues on macOS and Windows."
keywords:
  - "Claude Cowork sandbox troubleshooting"
  - "Claude Cowork permission denied"
  - "Claude Cowork cannot access files"
slug: "sandbox-troubleshooting"
order: 39
answer: "Most Claude Cowork sandbox and file errors come from four causes: cloud-synced placeholder files (OneDrive/iCloud), stale Claude Desktop sessions, overly broad folder permissions, or workspace admin restrictions. Isolate 3 local copies in a plain staging folder and restart Desktop to diagnose fast."
---

When a Cowork task stalls with a permission error, missing file, or sandbox disconnect, retrying the exact same prompt rarely fixes it. Work through these four root causes in order.

## Symptom-to-fix diagnostic table

| Symptom | Most likely root cause | Fastest verified fix |
| --- | --- | --- |
| "File not found" even though you see it in Finder/Explorer | OneDrive Files On-Demand or iCloud Optimize Storage stub | Copy files to a plain local folder outside cloud sync (e.g., `~/Cowork-Staging`) |
| "Permission denied" or silent read failure | Folder access revoked, macOS Privacy/Files permission missing, or read-only lock | Re-grant folder access in Claude Desktop and check OS Privacy & Security → Files and Folders |
| Task hangs mid-run on a large folder | Desktop app slept, lost network, or hit context bloat on 100+ files | Keep Desktop awake, split inputs into batches of 10–15 files, and start a fresh session |
| Works on personal account, blocked on work laptop | Organization workspace policy or endpoint DLP / firewall | Confirm Cowork and connector enablement with your IT/Workspace admin |
| Sandbox cannot install packages or reach a URL | Network isolation inside Cowork's execution sandbox | Provide required source files locally or use an approved [MCP connector](/docs/mcp-servers-guide) |

## Five-minute isolation test

1. Create a brand-new local folder on your main drive (outside iCloud, OneDrive, or Dropbox).
2. Drop **one small `.txt` file** inside it with three known lines of text.
3. Open **Claude Desktop** directly (not web or mobile), connect only that folder, and ask Cowork to read the file and echo its three lines.
4. If that succeeds, the sandbox works—your original issue was either cloud-sync stubs, file size, or a corrupted PDF/workbook.

## Related troubleshooting guides

- [Full Cowork troubleshooting checklist](/docs/troubleshooting)
- [Fix a missing Cowork tab](/docs/setup#missing-cowork)
- [macOS & Windows download and platform limits](/docs/download-and-platforms)
