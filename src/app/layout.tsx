import { siteBrand, siteURL } from "@/lib/site";
import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next"
import { GoogleAnalytics } from "@/components/analytics/GoogleAnalytics";
import { OrganizationJsonLd, WebsiteJsonLd } from "@/components/seo/JsonLd";

const siteTitle = "Claude Cowork Guide: Setup, Pricing, Plugins & Workflows (2026)";
const siteDescription =
  "Independent guide to Claude Cowork: setup on desktop or web, pricing and plans, plugins & MCP connectors, and reproducible workflows with sample files.";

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
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Lora:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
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
        <Analytics />
      </body>
    </html>
  );
}
