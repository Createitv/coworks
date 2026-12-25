import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ResourceShell } from "@/components/layout/ResourceShell";
import { ResourceRow } from "@/components/library/ResourceRow";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { getLibraryCategories, getLibraryCategory, getLibraryResource } from "@/lib/library/catalog";
import { publicPageMetadata } from "@/lib/page-metadata";
import { siteURL } from "@/lib/site";

export function generateStaticParams() {
  return getLibraryCategories().flatMap((category) =>
    category.subcategories.map((sub) => ({ category: category.slug, subcategory: sub.slug })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string; subcategory: string }>;
}): Promise<Metadata> {
  const value = await params;
  const category = getLibraryCategory(value.category);
  const sub = category?.subcategories.find((item) => item.slug === value.subcategory);
  return category && sub
    ? publicPageMetadata(
        `${sub.name}: Claude Cowork Resources | Coworks.dev`,
        sub.summary,
        `/library/categories/${category.slug}/${sub.slug}`,
      )
    : {};
}

export default async function LibrarySubcategoryPage({
  params,
}: {
  params: Promise<{ category: string; subcategory: string }>;
}) {
  const value = await params;
  const category = getLibraryCategory(value.category);
  const sub = category?.subcategories.find((item) => item.slug === value.subcategory);
  if (!category || !sub) notFound();

  const resources = sub.resourceSlugs.map(getLibraryResource).filter((resource) => resource !== undefined);

  return (
    <ResourceShell>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: siteURL },
          { name: "Library", url: `${siteURL}/library` },
          { name: category.name, url: `${siteURL}/library/categories/${category.slug}` },
          { name: sub.name, url: `${siteURL}/library/categories/${category.slug}/${sub.slug}` },
        ]}
      />
      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
        <nav aria-label="Breadcrumb" className="text-sm text-[#141413]/65 dark:text-[#faf9f5]/65">
          <Link href="/library" className="underline underline-offset-4 hover:text-[#c15f3c]">
            Library
          </Link>{" "}
          /{" "}
          <Link href={`/library/categories/${category.slug}`} className="underline underline-offset-4 hover:text-[#c15f3c]">
            {category.name}
          </Link>{" "}
          / <span className="text-[#141413] dark:text-[#faf9f5]">{sub.name}</span>
        </nav>

        <div className="mt-6">
          <span className="inline-flex rounded-full bg-[#d97757]/12 px-3 py-0.5 text-xs font-semibold uppercase tracking-wide text-[#a84927] dark:bg-[#d97757]/20 dark:text-[#f0a58b]">
            {resources.length} reviewed picks
          </span>
          <h1 className="mt-3 font-serif text-3xl font-medium tracking-tight text-[#141413] sm:text-5xl dark:text-[#faf9f5]">
            {sub.name}
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#141413]/75 sm:text-lg dark:text-[#faf9f5]/75">
            {sub.summary}
          </p>
          <p className="mt-2 text-sm text-[#141413]/60 dark:text-[#faf9f5]/60">
            A focused selection of {resources.length} reviewed resources for this job.
          </p>
        </div>

        {category.subcategories.length > 1 && (
          <nav aria-label="Sibling subcategories" className="mt-6 flex flex-wrap gap-2">
            {category.subcategories.map((sibling) => (
              <Link
                key={sibling.slug}
                href={`/library/categories/${category.slug}/${sibling.slug}`}
                className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition ${
                  sibling.slug === sub.slug
                    ? "bg-[#141413] text-[#faf9f5] dark:bg-[#faf9f5] dark:text-[#141413]"
                    : "border border-[#e8e6dc] bg-white text-[#141413] hover:border-[#d97757] dark:border-white/15 dark:bg-white/5 dark:text-[#faf9f5]"
                }`}
              >
                {sibling.name}
              </Link>
            ))}
          </nav>
        )}

        <ul className="mt-8">{resources.map((resource) => <ResourceRow key={resource.slug} resource={resource} />)}</ul>
      </main>
    </ResourceShell>
  );
}
