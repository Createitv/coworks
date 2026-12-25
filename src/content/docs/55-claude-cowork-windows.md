---
title: "Claude Cowork on Windows (2026): Download, Setup & OneDrive Fix"
description: "Complete guide to installing and running Claude Cowork on Windows 11/10 via Claude Desktop. Includes official download steps, local staging folders, OneDrive fixes, and troubleshooting."
keywords:
  - "Claude Cowork Windows"
  - "Claude Cowork download Windows"
  - "Claude Desktop Windows Cowork"
  - "Claude Cowork OneDrive issue"
slug: "claude-cowork-windows"
order: 55
answer: "Claude Cowork runs on Windows inside the official Claude Desktop app (download only from claude.com/download) with an eligible paid Claude plan (Pro, Max, Team, or Enterprise). For reliable local file access on Windows, stage task copies in a plain local folder like C:\\Users\\<you>\\Documents\\Cowork-Staging instead of an online-only OneDrive folder."
---

Early 2026 guides often claimed Claude Cowork was macOS-only. **That is outdated**: Anthropic ships Claude Cowork on **Windows (via Claude Desktop)** alongside macOS, web, and mobile for eligible paid plans. Most Windows setup failures come from three avoidable issues: outdated installers, OneDrive cloud-only placeholder files, or corporate endpoint restrictions.

## Windows requirements & pre-flight checklist

| Check | Requirement | How to verify |
| --- | --- | --- |
| **Claude plan** | Pro ($20/mo), Max, Team, or Enterprise | Confirm in account billing ([plans & pricing](/docs/plans-and-pricing)) |
| **Installer source** | Official Claude Desktop for Windows | Download only from [claude.com/download](https://claude.com/download) |
| **Local staging folder** | Plain local disk path (not OneDrive cloud-only) | Create `C:\Users\<you>\Cowork-Staging` |
| **Work device policy** | IT / Defender / Entra approval if on corporate PC | Check with IT before connecting Microsoft 365 |

## Step-by-step: set up Claude Cowork on Windows

1. **Install or update Claude Desktop:** Download the official Windows installer from [claude.com/download](https://claude.com/download) and restart the app after updating.
2. **Sign in to the right workspace:** Use the account that holds your paid Claude subscription. If you belong to multiple workspaces, switch to the paid seat.
3. **Open Cowork (or the unified chat box):** Select **Cowork** if your interface shows a mode selector, or describe your multi-step task directly if Chat and Cowork are unified on your account (see [missing Cowork tab fix](/docs/setup#missing-cowork)).
4. **Connect a clean Windows staging folder:** Copy 3–5 test files into `C:\Users\<you>\Cowork-Staging\test-run`, grant folder access when prompted, and run a read-only file list check first.

### Copy-ready Windows verification prompt

```text
Inspect only the connected folder C:\Users\<you>\Cowork-Staging\test-run.
1. List every filename, file size, and last-modified date in a Markdown table.
2. Confirm whether any file is unreadable or 0 bytes (possible OneDrive placeholder).
3. Do not modify, rename, or delete any file.
```

## The #1 Windows pitfall: OneDrive “Files On-Demand”

On Windows 11, `Desktop` and `Documents` are often synced to **OneDrive** by default. OneDrive replaces older files with **cloud-only stubs** (0 local bytes until opened). When Claude Cowork tries to read those stubs inside its sandbox, tasks fail or return empty content.

**Two permanent fixes:**
- **Best:** Put your Cowork staging folder outside OneDrive (for example, `C:\Cowork-Staging\`).
- **Alternative:** Right-click your OneDrive task folder in File Explorer and choose **Always keep on this device** before starting Cowork.

## Connecting Microsoft 365 & troubleshooting on Windows

- **Outlook, OneDrive, SharePoint & Teams:** Connect through **Customize -> Connectors -> Microsoft 365** instead of pointing Cowork at raw synced cache folders (see our [Microsoft 365 connector guide](/docs/microsoft-365-connector)).
- **Sandbox startup or Defender blocks:** If Cowork fails to initialize its local workspace on a managed Windows laptop, follow our [sandbox troubleshooting guide](/docs/sandbox-troubleshooting) and [general troubleshooting checklist](/docs/troubleshooting).
- **Cross-platform reference:** Compare macOS, Windows, web, and mobile capabilities in [Download & Platforms](/docs/download-and-platforms).
