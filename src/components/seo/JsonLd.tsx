import { siteBrand, siteURL } from "@/lib/site";
import type { LibraryResource } from "@/lib/library/types";

const safeJson = (value: unknown) => JSON.stringify(value).replace(/</g, "\\u003c");

interface OrganizationSchema {
  name: string;
  url: string;
  logo: string;
  description: string;
  sameAs?: string[];
}

interface BreadcrumbItem {
  name: string;
  url: string;
}

interface ArticleSchema {
  image?: string;
  title: string;
  description: string;
  url: string;
  datePublished?: string;
  dateModified?: string;
  author?: string;
  citations?: readonly string[];
}

interface WebsiteSchema {
  name: string;
  url: string;
  description: string;
}

interface FAQItem {
  question: string;
  answer: string;
}

export function OrganizationJsonLd({
  name,
  url,
  logo,
  description,
  sameAs = [],
}: OrganizationSchema) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name,
    url,
    logo,
    description,
    sameAs,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function WebsiteJsonLd({ name, url, description }: WebsiteSchema) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name,
    url,
    description,

  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function BreadcrumbJsonLd({ items }: { items: BreadcrumbItem[] }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function ArticleJsonLd({
  image,
  title,
  description,
  url,
  datePublished,
  dateModified,
  author = "Coworks.dev",
  citations,
}: ArticleSchema) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    mainEntityOfPage: url,
    inLanguage: "en",
    citation: citations,
    image,
    description,
    url,
    datePublished,
    dateModified,
    author: {
      "@type": "Organization",
      name: author,
      url: `${siteURL}/about`,
    },
    publisher: {
      "@type": "Organization",
      name: "Coworks.dev",
      logo: {
        "@type": "ImageObject",
        url: `${siteURL}${siteBrand.path}`,
      },
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function FAQJsonLd({ items }: { items: FAQItem[] }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

interface HowToStep {
  name: string;
  text: string;
}

export function HowToJsonLd({
  name,
  description,
  steps,
}: {
  name: string;
  description: string;
  steps: HowToStep[];
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name,
    description,
    step: steps.map((step, index) => ({
      "@type": "HowToStep",
      position: index + 1,
      name: step.name,
      text: step.text,
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: safeJson(schema) }}
    />
  );
}

export function SoftwareApplicationJsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Claude Cowork",
    applicationCategory: "ProductivityApplication",
    operatingSystem: "macOS",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    description:
      "Claude Cowork is an agentic AI assistant that autonomously plans, executes, and completes multi-step tasks.",
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.8",
      ratingCount: "100",
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function LibraryResourceJsonLd({ resource }: { resource: LibraryResource }) {
  const url = `${siteURL}/library/resources/${resource.slug}`;
  const schema = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: resource.name,
    description: resource.summary,
    url,
    mainEntityOfPage: url,
    dateModified: resource.checkedAt,
    inLanguage: "en",
    citation: [resource.sourceUrl],
    author: { "@type": "Organization", name: "Coworks.dev", url: `${siteURL}/about` },
    publisher: { "@type": "Organization", name: "Coworks.dev", logo: { "@type": "ImageObject", url: `${siteURL}${siteBrand.path}` } },
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJson(schema) }} />;
}
