---
title: "Claude Cowork Computer Use & Browser Controls (2026): Safe Setup"
description: "How Claude Cowork computer use and built-in browser controls work on desktop, when to use MCP instead, and strict guardrails for on-screen actions."
keywords:
  - "Claude Cowork computer use"
  - "Claude Cowork browser"
  - "Claude Desktop computer use"
slug: "claude-cowork-computer-use"
order: 47
answer: "Claude Cowork's computer use lets Claude inspect screens and interact with desktop apps or browser pages when no API or MCP connector exists. Use it only as a fallback after connectors and local files—and keep sensitive logins, banking tabs, and destructive actions strictly out of scope."
---

On-screen computer use makes for dramatic demos, but **in daily work it should be your last resort, not your default route**. Whenever a clean [MCP connector](/docs/mcp-servers-guide) or staged local folder can do the job, it is faster, cheaper on tokens, and far less brittle than clicking UI buttons.

## When to use Computer Use vs. Connectors vs. Local Files

| Route | Speed & reliability | Token cost | Best used for |
| --- | --- | --- | --- |
| **Staged local folder** | Highest | Lowest | PDFs, Excel, CSVs, Markdown, folder cleanup |
| **MCP / SaaS connector** | High | Low–medium | Gmail, Drive, M365, Notion, Linear, HubSpot, GA4 |
| **Computer use / Browser** | Medium (UI changes break steps) | High (screenshots every turn) | Legacy web portals, vendor dashboards with no API/export, visual QA checks |

## Five mandatory safety rules for on-screen sessions

1. **Close unrelated tabs and apps first.** Never leave banking, payroll, password managers, or production admin panels open on screen during a computer-use session.
2. **Use a dedicated browser profile.** Keep an isolated profile logged only into the specific portal needed for the task.
3. **Require confirmation before any Submit, Send, Pay, or Delete click.** Instruct Cowork to stop on the review screen so you click the final button yourself.
4. **Watch the first run live.** Do not walk away from an untested on-screen workflow—verify how it handles popups, pagination, and login timeouts.
5. **Avoid CAPTCHA or anti-bot gates.** Stop and complete human verification manually whenever a site requests it.

Watch Anthropic's walkthrough in [Claude Cowork computer use and desktop controls](/videos/claude-cowork-computer-use) or check [security and enterprise controls](/docs/security-and-enterprise).
