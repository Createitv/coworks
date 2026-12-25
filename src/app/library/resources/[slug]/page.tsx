import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ResourceShell } from "@/components/layout/ResourceShell";
import { ResourceDetail } from "@/components/library/ResourceDetail";
import { getLibraryResource, getPublishedResources } from "@/lib/library/catalog";
import { publicPageMetadata } from "@/lib/page-metadata";
import { LibraryResourceJsonLd } from "@/components/seo/JsonLd";

export function generateStaticParams() { return getPublishedResources().map(({ slug }) => ({ slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const resource = getLibraryResource((await params).slug);
  return resource ? publicPageMetadata(`${resource.name}: Compatibility, Setup and Safety | Coworks.dev`, resource.summary, `/library/resources/${resource.slug}`) : {};
}

export default async function LibraryResourcePage({ params }: { params: Promise<{ slug: string }> }) {
  const resource = getLibraryResource((await params).slug);
  if (!resource) notFound();
  const categorySet = new Set(resource.categories);
  const relatedResources = getPublishedResources()
    .filter((candidate) => candidate.slug !== resource.slug)
    .sort((a, b) => {
      const aOverlap = a.categories.filter((c) => categorySet.has(c)).length + (a.type === resource.type ? 1 : 0);
      const bOverlap = b.categories.filter((c) => categorySet.has(c)).length + (b.type === resource.type ? 1 : 0);
      return bOverlap - aOverlap;
    })
    .slice(0, 6);
  return (
    <ResourceShell>
      <LibraryResourceJsonLd resource={resource} />
      <ResourceDetail resource={resource} relatedResources={relatedResources} />
    </ResourceShell>
  );
}
