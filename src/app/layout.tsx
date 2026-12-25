import { siteBrand, siteURL } from "@/lib/site";
import type { Metadata, Viewport } from "next";
import { Lora } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next"
import Script from "next/script";
import { GoogleAnalytics } from "@/components/analytics/GoogleAnalytics";
import { OmniPanelEvents } from "@/components/analytics/OmniPanelEvents";
import { OrganizationJsonLd, WebsiteJsonLd } from "@/components/seo/JsonLd";

const lora = Lora({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-lora",
  display: "swap",
});

const siteTitle = "Claude Cowork Guide: How to Open It, Pricing & Examples";
const siteDescription =
  "Learn what Claude Cowork does, how to open it on web or desktop, and which plans include it. Try a guided task with sample files and check your results.";

export const metadata: Metadata = {
  metadataBase: new URL(siteURL),
  title: {
    default: siteTitle,
    template: "%s | Claude Cowork",
  },
  description: siteDescription,
  authors: [{ name: "Coworks.dev", url: `${siteURL}/about` }],
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    url: siteURL,
    siteName: "Claude Cowork",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: `${siteURL}${siteBrand.path}`,
        width: siteBrand.width,
        height: siteBrand.height,
        alt: siteBrand.alt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: [`${siteURL}${siteBrand.path}`],
  },
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: { url: siteBrand.path, type: "image/webp", sizes: "512x512" },
    apple: { url: "/coworks-apple-touch-icon.png?v=cloud", sizes: "180x180", type: "image/png" },
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#faf9f5" },
    { media: "(prefers-color-scheme: dark)", color: "#141413" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const gaId = process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS_ID;

  // Inline script to set theme before page renders (defaults to warm ivory light mode)
  const themeScript = `
    (function() {
      try {
        document.documentElement.classList.toggle('dark', localStorage.getItem('theme') === 'dark');
      } catch {}
    })();
  `;

  return (
    <html lang="en" className={lora.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <OrganizationJsonLd
          name="Coworks.dev"
          url={siteURL}
          logo={`${siteURL}${siteBrand.path}`}
          description={siteDescription}
          sameAs={["https://github.com/Createitv/awesome-claude-cowork"]}
        />
        <WebsiteJsonLd
          name="Coworks.dev"
          url={siteURL}
          description={siteDescription}
        />
      </head>
      <body className="antialiased">
        {children}
        <GoogleAnalytics gaId={gaId} />
        <OmniPanelEvents />
        <Script
          id="omnipanel"
          src="https://api-dash.lingxiaoyao.cn/omnipanel.js"
          strategy="afterInteractive"
          data-project-id="web_ebf06cf199d28701"
          data-api-url="https://api-dash.lingxiaoyao.cn"
          data-environment={process.env.VERCEL_ENV === "production" ? "production" : "test"}
          data-app-version={process.env.VERCEL_DEPLOYMENT_ID || process.env.VERCEL_GIT_COMMIT_SHA || "local"}
          data-routing="history"
          data-include-search="false"
          data-track-outgoing-links="true"
        />
        <Analytics />
      </body>
    </html>
  );
}
