import { publicPageMetadata } from "@/lib/page-metadata";
import { SimplePage } from "@/components/layout/SimplePage";

const title = "About Coworks.dev";
const description = "Learn who maintains Coworks.dev, how to contact us and where to find our independent guides to Claude Cowork.";

export const metadata = publicPageMetadata(title, description, "/about");

const sections = [
  {
    heading: "Looking for Claude Cowork?",
    body: [
      <>Start with <a href="/docs/introduction" data-track="about_intro_click">What is Claude Cowork?</a> to see how a folder of receipts becomes a spreadsheet you can check.</>,
      <>Already have an account? <a href="/docs/setup#start">Open Cowork on the web or desktop</a> or <a href="/docs/plans-and-pricing">check which plans include it</a>.</>,
    ],
  },
  {
    heading: "Who publishes this site",
    body: [
      "Coworks.dev is independently maintained and has no affiliation with Anthropic. Claude and Claude Cowork are Anthropic products.",
      <>For corrections or questions about this site, <a href="/connect-me">contact the site maintainer</a>.</>,
    ],
  },
  {
    heading: "What you can find here",
    body: [
      <>Read the <a href="/docs/setup">setup guide</a> for account, platform, and folder requirements, or try the <a href="/docs/receipt-audit">receipt workflow</a> with synthetic data and a reference output.</>,
      <>For current product availability, see the <a href="https://support.claude.com/en/articles/13345190-get-started-with-claude-cowork">Claude Help Center</a>.</>,
    ],
  },
];

export default function Page() {
  return <SimplePage title={title} description={description} sections={sections} />;
}
