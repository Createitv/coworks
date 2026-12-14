# Coworks.dev 外链与分发执行包（可直接复制发布）

> 已自动发布的高权重 GitHub 外链资产：
> - 开源仓库：`https://github.com/Createitv/awesome-claude-cowork`（已设 Homepage 为 `https://www.coworks.dev`，已打 9 个核心 Topics，并已写入 `OrganizationJsonLd.sameAs`）
> - 公开 Gist 1（Excel 公式优先模板）：`https://gist.github.com/Createitv/17e873f49b6a7ab44ad4f91d212a5f8f`
> - 公开 Gist 2（MCP 安全清单）：`https://gist.github.com/Createitv/a9dd8480a037da7768eec5098b5877d0`

---

## 一、Dev.to / Hashnode / Medium 长文稿（直接复制发布，自带自然上下文锚文本）

**建议标题：** `Why Most Claude Cowork Prompts Burn Your Usage Limits (And the 3-Tab Excel Rule That Fixes It)`
**Tags：** `claude`, `ai`, `productivity`, `mcp`

```markdown
Most people approach **Claude Cowork** the same way they use regular Claude Chat: type two vague sentences, attach a folder, and hope to iterate.

In practice, that is the fastest way to burn through your [Claude Cowork usage limits](https://www.coworks.dev/docs/usage-limits) and end up with hardcoded spreadsheet totals you still have to re-check manually.

After testing dozens of file, PDF, and MCP workflows for [Coworks.dev](https://www.coworks.dev/), three rules consistently cut token burn by 50–70% and make outputs auditable in under 2 minutes.

### 1. Stage a clean copy folder (never connect `~/Documents`)
Two failure modes happen constantly on macOS and Windows:
- Connecting a folder with 200 unrelated files bloats context on every turn.
- Connecting an iCloud or OneDrive folder with online-only placeholder stubs triggers silent "file not found" errors ([macOS & Windows setup guide](https://www.coworks.dev/docs/download-and-platforms)).

Always copy only the 5–15 files needed for the current task into a plain local staging folder like `~/Cowork-Staging/`.

### 2. Never trust hardcoded AI totals — use the 3-tab Formula-First Excel rule
Let Claude extract and structure messy rows, but force **live Excel formulas** to do 100% of the arithmetic:
- `Raw_Data`: one row per record (`source_file`, `currency`, `amount`, `review_flag`). Leave unreadable amounts blank and flag them `CHECK_AMOUNT`.
- `Summary`: live `SUMIFS` / `COUNTIFS` formulas grouped by currency — zero hardcoded numbers.
- `Checks`: reconcile input file count, duplicate IDs, blank amounts, and total reconciliation.

You can test this exact pattern on our free 3-receipt synthetic dataset with an answer key here: [Claude Cowork Receipt Audit Exercise](https://www.coworks.dev/docs/receipt-audit) (and full [Excel & Spreadsheets Guide](https://www.coworks.dev/docs/excel-and-spreadsheets)).

### 3. Follow the 3-Connector Rule for MCP servers
Connecting 10 MCP servers at once dumps huge tool schemas into every turn and widens prompt-injection blast radius. Keep **2–3 relevant connectors** active per workflow and verify every new server with a single read-only query first.

We maintain an ad-free directory of [70 reviewed plugins & MCP connectors](https://www.coworks.dev/library) (Notion, Linear, Jira, HubSpot, Google Analytics, Stripe, Supabase, etc.) documenting permissions, risks, and a safe first test for each one, plus an open-source template repo at [awesome-claude-cowork](https://github.com/Createitv/awesome-claude-cowork).
```

---

## 二、Reddit `r/ClaudeAI` 社区分享帖（干货讨论向，防被删帖）

**建议标题：** `I built a free 3-file synthetic benchmark + 70 reviewed MCP/plugin safety cards for Claude Cowork (ad-free)`

```markdown
A lot of Claude Cowork guides show cherry-picked demos without explaining what happens when a receipt is unreadable, a folder is inside OneDrive On-Demand, or 10 MCP connectors eat your usage window.

I put together an independent, ad-free resource hub (**coworks.dev**) focused on verifiable workflows:
- A downloadable 3-receipt synthetic test pack with an answer key so you can objectively grade Cowork (or compare it against ChatGPT / Copilot / Gemini): https://www.coworks.dev/docs/receipt-audit
- A "Formula-First" 3-tab Excel brief template so Excel does the math instead of hardcoded LLM totals: https://www.coworks.dev/docs/excel-and-spreadsheets
- 70 reviewed MCP servers & plugins (Notion, Linear, GA4, HubSpot, Stripe, Supabase, etc.) listing permissions, risks, and a read-only safe first test: https://www.coworks.dev/library
- Also mirrored the prompt templates on GitHub: https://github.com/Createitv/awesome-claude-cowork

Curious what guardrails everyone else uses for local folders and MCP write permissions?
```

---

## 三、Hacker News (`Show HN`) 标题与首评

- **Title：** `Show HN: Coworks.dev – Ad-free Claude Cowork guides, 70 reviewed MCPs, and verifiable benchmarks`
- **URL：** `https://www.coworks.dev/`
- **首评要点：** 强调“无广告、每条 MCP 均标注权限/风险/只读首测、提供合成数据+答案的收据审计基准测试、以及面向 AI Agent 的 `/llms.txt` 与 `/knowledge.json`”。

---

## 四、高权重目录站 & Awesome PR 提交通道清单（逐个提交可拿 10–15 条高 DR 外链）

| 平台 | 提交入口 / 方式 | 推荐提交信息 |
| --- | --- | --- |
| **GitHub Awesome MCP Lists** | 向 `punkpeye/awesome-mcp-servers`、`wong2/awesome-mcp-servers` 等热门列表提交 PR | 将 `https://www.coworks.dev/library` 或 `https://github.com/Createitv/awesome-claude-cowork` 提交到 Guides / Curated Directories 分类 |
| **AlternativeTo** | `https://alternativeto.net/` | 提交为 Claude Cowork 独立指南与 MCP 目录资源 |
| **SaaSHub** | `https://www.saashub.com/` | 提交 `coworks.dev`（AI Productivity / Guides） |
| **There's An AI For That** | `https://theresanaiforthat.com/submit/` | 分类：Claude Cowork Guides & MCP Directory |
| **Futurepedia / Toolify** | 官方 Submit Tool 页面 | 突出 70+ Reviewed MCP Connectors & Verifiable Templates |
| **Product Hunt** | Launch / Discussion | 以“Ad-free Claude Cowork Guide + 70 Reviewed MCPs + Verifiable Benchmark”发布 |
