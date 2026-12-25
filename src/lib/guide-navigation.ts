type Entry = { label: string; href: string; hint: string };
type NavItem = { label: string; href: string } | { label: string; links: Entry[] };

export const guideNavigation: NavItem[] = [
  { label: "What is Cowork", href: "/docs/introduction" },
  { label: "Pricing", href: "/docs/plans-and-pricing" },
  { label: "Setup", href: "/docs/setup" },
  { label: "Plugins", href: "/docs/plugins-and-connectors" },
  { label: "Videos", href: "/videos" },
  {
    label: "More",
    links: [
      { label: "All documentation (55)", href: "/docs", hint: "Browse the complete written handbook." },
      { label: "Plugin & MCP library (84)", href: "/library", hint: "Find reviewed tools by task and compatibility." },
      { label: "Prompt templates", href: "/docs/templates", hint: "Search and copy ready-to-run task briefs." },
      { label: "Workflows & use cases", href: "/docs/use-cases", hint: "Step-by-step tasks with verifiable outputs." },
      { label: "Official plugin directory", href: "/docs/plugin-directory", hint: "Role-based official plugins and starter tests." },
      { label: "Troubleshooting", href: "/docs/troubleshooting", hint: "Fix missing tab, file, and connector issues." },
      { label: "Help & FAQ", href: "/docs/faq", hint: "Direct answers on plans, access, and limits." },
      { label: "AI access guide", href: "/ai-guide", hint: "Public Markdown, llms.txt, and JSON index." },
    ],
  },
];
