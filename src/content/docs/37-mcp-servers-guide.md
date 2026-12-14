---
title: "Claude Cowork MCP Servers Guide (2026): Setup, Safety & Top Connectors"
description: "Complete guide to MCP servers in Claude Cowork: how Model Context Protocol works, the 3-connector rule, read-only testing, and reviewed MCP integrations."
keywords:
  - "Claude Cowork MCP servers"
  - "Claude Cowork MCP guide"
  - "best MCP servers for Claude Cowork"
slug: "mcp-servers-guide"
order: 37
answer: "MCP (Model Context Protocol) servers let Claude Cowork read from and act on external tools like Google Drive, HubSpot, Notion, Linear, Slack, and Google Analytics. Follow the 3-connector rule: enable only 2–3 MCP servers per workflow, verify read-only queries first, and require approval before any write action."
---

Model Context Protocol (MCP) is what turns Claude Cowork from a local-folder assistant into a cross-app workspace operator. Instead of exporting CSVs by hand from five tools, Cowork can query live records directly—provided you configure permissions with discipline.

## Our opinionated rule: the 3-connector limit

Many guides tell you to connect every SaaS tool you own at once. **That is a mistake for two reasons:**

1. **Tool confusion & token overhead:** Every active MCP server adds tool schemas into context, burning [usage allowance](/docs/usage-limits) and making tool selection noisier.
2. **Blast radius:** Combining untrusted web or email inputs with write-enabled CRM, messaging, and billing MCP servers increases prompt-injection risk—see [security and enterprise controls](/docs/security-and-enterprise).

Keep **2–3 relevant connectors** active for a given workflow, and verify every new MCP server with a single known read-only record before enabling writes.

## High-value MCP servers & connectors by workflow

| Workflow | Recommended MCP / Connector | What to test first (read-only) |
| --- | --- | --- |
| **Office & email** | [Google Workspace](/library/resources/google-workspace), [Microsoft 365](/library/resources/microsoft-365) | Retrieve one known email thread and one named document |
| **Marketing & analytics** | [Google Analytics MCP](/library/resources/google-analytics-mcp), [HubSpot MCP](/library/resources/hubspot-mcp), [Firecrawl MCP](/library/resources/firecrawl-mcp) | Query last 7 days of sessions or one known contact record |
| **Product & engineering** | [GitHub plugin](/library/resources/github-plugin), [Linear MCP](/library/resources/linear-mcp), [Jira MCP](/library/resources/jira-mcp), [Figma MCP](/library/resources/figma-mcp) | List open issues for one project or inspect one known ticket |
| **Knowledge & operations** | [Notion MCP](/library/resources/notion-mcp), [Slack plugin](/library/resources/slack-plugin), [Airtable MCP](/library/resources/airtable-mcp), [Asana MCP](/library/resources/asana-mcp) | Fetch one named wiki page or project board |
| **Revenue & data** | [Stripe MCP](/library/resources/stripe-mcp), [Salesforce MCP](/library/resources/salesforce-mcp), [Supabase MCP](/library/resources/supabase-mcp) | Read one test invoice, opportunity, or read-only table schema |

## Four-step safe MCP rollout

1. **Check provenance first.** Prefer official Anthropic or vendor-maintained MCP servers over unreviewed community packages.
2. **Authenticate the intended account.** Double-check personal vs. work accounts and sandbox vs. production workspaces.
3. **Run one known read-only query.** Ask Cowork to fetch a record whose exact values you already know, then verify the returned fields.
4. **Gate all writes behind human approval.** Never enable unattended deletes, sends, or billing updates until you have audited multiple supervised runs.

Explore every reviewed MCP server, its permissions, risks, and safe first test in our [Plugin & MCP Library](/library), or follow the [connector checklist](/docs/connector-checklist).
