import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { notFound } from "next/navigation";
import { ResourceShell } from "@/components/layout/ResourceShell";
import { ResourceRow } from "@/components/library/ResourceRow";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { getLibraryResource, getLibraryScenario, getLibraryScenarios } from "@/lib/library/catalog";
import { publicPageMetadata } from "@/lib/page-metadata";
import { siteURL } from "@/lib/site";

export function generateStaticParams() {
  return getLibraryScenarios().map(({ slug }) => ({ scenario: slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ scenario: string }> }): Promise<Metadata> {
  const scenario = getLibraryScenario((await params).scenario);
  return scenario
    ? publicPageMetadata(
        `${scenario.name} with Claude Cowork | Coworks.dev`,
        scenario.summary,
        `/library/scenarios/${scenario.slug}`,
      )
    : {};
}

export default async function LibraryScenarioPage({ params }: { params: Promise<{ scenario: string }> }) {
  const scenario = getLibraryScenario((await params).scenario);
  if (!scenario) notFound();

  const resources = scenario.resourceSlugs.flatMap((slug) => {
    const resource = getLibraryResource(slug);
    return resource ? [resource] : [];
  });
  const otherScenarios = getLibraryScenarios()
    .filter((entry) => entry.slug !== scenario.slug)
    .slice(0, 6);

  return (
    <ResourceShell>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: siteURL },
          { name: "Library", url: `${siteURL}/library` },
          { name: scenario.name, url: `${siteURL}/library/scenarios/${scenario.slug}` },
        ]}
      />
      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
        <nav aria-label="Breadcrumb" className="text-sm text-[#141413]/65 dark:text-[#faf9f5]/65">
          <Link href="/library" className="underline underline-offset-4 hover:text-[#c15f3c]">
            Library
          </Link>{" "}
          / <span>Workflow</span> / <span className="text-[#141413] dark:text-[#faf9f5]">{scenario.name}</span>
        </nav>

        <div className="mt-6 grid gap-10 lg:grid-cols-[minmax(0,1fr)_18rem] lg:items-start">
          <div className="min-w-0">
            <span className="inline-flex rounded-full bg-[#d97757]/12 px-3 py-0.5 text-xs font-semibold uppercase tracking-wide text-[#a84927] dark:bg-[#d97757]/20 dark:text-[#f0a58b]">
              Workflow blueprint
            </span>
            <h1 className="mt-3 font-serif text-3xl font-medium tracking-tight text-[#141413] sm:text-5xl dark:text-[#faf9f5]">
              {scenario.name}
            </h1>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#141413]/75 sm:text-lg dark:text-[#faf9f5]/75">
              {scenario.summary}
            </p>

            <div className="mt-8 grid gap-5 md:grid-cols-2">
              <section className="rounded-2xl border border-[#e8e6dc] bg-white p-5 dark:border-white/10 dark:bg-[#1c1b19]">
                <h2 className="font-serif text-xl font-semibold">Inputs</h2>
                <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-[#141413]/80 dark:text-[#faf9f5]/80">
                  {scenario.inputs?.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>
              <section className="rounded-2xl border border-[#e8e6dc] bg-white p-5 dark:border-white/10 dark:bg-[#1c1b19]">
                <h2 className="font-serif text-xl font-semibold">Expected output</h2>
                <p className="mt-3 text-sm leading-6 text-[#141413]/80 dark:text-[#faf9f5]/80">{scenario.output}</p>
              </section>
            </div>

            <section className="mt-8">
              <h2 className="font-serif text-2xl font-semibold">Recommended resources ({resources.length})</h2>
              <ul className="mt-3">{resources.map((resource) => <ResourceRow key={resource.slug} resource={resource} />)}</ul>
            </section>

            <section className="mt-8 rounded-2xl border border-[#e8e6dc] border-l-4 border-l-[#d97757] bg-white p-6 dark:border-white/10 dark:border-l-[#d97757] dark:bg-[#1c1b19]">
              <h2 className="font-serif text-xl font-semibold">Review before using the result</h2>
              <ul className="mt-3 space-y-2 text-sm leading-6 text-[#141413]/85 dark:text-[#faf9f5]/85">
                {scenario.review?.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[#c15f3c] dark:text-[#d97757]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Link
                href={scenario.guide}
                data-track="scenario_open_guide"
                className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-[#141413] px-5 py-2.5 text-sm font-semibold text-[#faf9f5] transition hover:bg-[#2c2b29] dark:bg-[#faf9f5] dark:text-[#141413]"
              >
                Open the complete workflow guide
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </section>
          </div>

          <aside aria-label="More workflows" className="lg:sticky lg:top-20">
            <div className="rounded-2xl border border-[#e8e6dc] bg-white p-5 dark:border-white/10 dark:bg-[#1c1b19]">
              <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#c15f3c] dark:text-[#d97757]">
                More workflows
              </h2>
              <ul className="mt-4 divide-y divide-[#e8e6dc] dark:divide-white/10">
                {otherScenarios.map((entry) => (
                  <li key={entry.slug} className="py-3 first:pt-0 last:pb-0">
                    <Link
                      href={`/library/scenarios/${entry.slug}`}
                      data-track="scenario_related_click"
                      className="group block"
                    >
                      <p className="text-sm font-semibold text-[#141413] group-hover:text-[#c15f3c] dark:text-[#faf9f5] dark:group-hover:text-[#f0a58b]">
                        {entry.name}
                      </p>
                      <p className="mt-0.5 line-clamp-2 text-xs text-[#141413]/65 dark:text-[#faf9f5]/65">
                        {entry.summary}
                      </p>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </main>
    </ResourceShell>
  );
}
