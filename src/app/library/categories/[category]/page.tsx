import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ResourceShell } from "@/components/layout/ResourceShell";
import { ResourceRow } from "@/components/library/ResourceRow";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { getLibraryCategories, getLibraryCategory, getLibraryScenarios, getPublishedResources } from "@/lib/library/catalog";
import { publicPageMetadata } from "@/lib/page-metadata";
import { siteURL } from "@/lib/site";

export function generateStaticParams() {
  return getLibraryCategories().map(({ slug }) => ({ category: slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ category: string }> }): Promise<Metadata> {
  const category = getLibraryCategory((await params).category);
  return category
    ? publicPageMetadata(
        `${category.name}: Claude Cowork Resources | Coworks.dev`,
        category.summary,
        `/library/categories/${category.slug}`,
      )
    : {};
}

export default async function LibraryCategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const category = getLibraryCategory((await params).category);
  if (!category) notFound();

  const resources = getPublishedResources().filter((resource) => resource.categories.includes(category.slug));
  const scenarios = getLibraryScenarios().filter((scenario) =>
    scenario.resourceSlugs.some((slug) => resources.some((resource) => resource.slug === slug)),
  );

  return (
    <ResourceShell>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: siteURL },
          { name: "Library", url: `${siteURL}/library` },
          { name: category.name, url: `${siteURL}/library/categories/${category.slug}` },
        ]}
      />
      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
        <nav aria-label="Breadcrumb" className="text-sm text-[#141413]/65 dark:text-[#faf9f5]/65">
          <Link href="/library" className="underline underline-offset-4 hover:text-[#c15f3c]">
            Library
          </Link>{" "}
          / <span>Category</span> / <span className="text-[#141413] dark:text-[#faf9f5]">{category.name}</span>
        </nav>

        <div className="mt-6">
          <span className="inline-flex rounded-full bg-[#d97757]/12 px-3 py-0.5 text-xs font-semibold uppercase tracking-wide text-[#a84927] dark:bg-[#d97757]/20 dark:text-[#f0a58b]">
            {resources.length} reviewed resources
          </span>
          <h1 className="mt-3 font-serif text-3xl font-medium tracking-tight text-[#141413] sm:text-5xl dark:text-[#faf9f5]">
            {category.name}
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#141413]/75 sm:text-lg dark:text-[#faf9f5]/75">
            {category.summary}
          </p>
        </div>

        {category.subcategories.length > 0 && (
          <nav aria-label="Subcategories" className="mt-6 flex flex-wrap gap-2">
            {category.subcategories.map((sub) => (
              <Link
                key={sub.slug}
                href={`/library/categories/${category.slug}/${sub.slug}`}
                data-track="category_subcategory_click"
                className="rounded-full border border-[#e8e6dc] bg-white px-3.5 py-1.5 text-sm font-medium text-[#141413] transition hover:border-[#d97757] hover:text-[#c15f3c] dark:border-white/15 dark:bg-white/5 dark:text-[#faf9f5] dark:hover:border-[#d97757]"
              >
                {sub.name}
              </Link>
            ))}
          </nav>
        )}

        <section className="mt-10">
          <h2 className="font-serif text-2xl font-semibold">Reviewed resources</h2>
          <ul className="mt-3">{resources.map((resource) => <ResourceRow key={resource.slug} resource={resource} />)}</ul>
        </section>

        {scenarios.length > 0 && (
          <section className="mt-10 rounded-2xl border border-[#e8e6dc] bg-white p-6 dark:border-white/10 dark:bg-[#1c1b19]">
            <h2 className="font-serif text-xl font-semibold">Related workflows</h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {scenarios.map((scenario) => (
                <li key={scenario.slug}>
                  <Link
                    href={`/library/scenarios/${scenario.slug}`}
                    data-track="category_related_scenario"
                    className="block rounded-xl border border-[#e8e6dc] p-3.5 transition hover:border-[#d97757] dark:border-white/10"
                  >
                    <span className="block text-sm font-semibold">{scenario.name}</span>
                    <span className="mt-1 block line-clamp-2 text-xs text-[#141413]/65 dark:text-[#faf9f5]/65">
                      {scenario.summary}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </main>
    </ResourceShell>
  );
}
