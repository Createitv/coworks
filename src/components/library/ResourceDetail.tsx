import Link from "next/link";
import { ArrowUpRight, CheckCircle2, ShieldCheck } from "lucide-react";
import type { LibraryResource } from "@/lib/library/types";
import { CompatibilityEvidence } from "./CompatibilityEvidence";
import { ProvenancePanel } from "./ProvenancePanel";
import { CopyTextButton } from "./CopyTextButton";

export function ResourceDetail({
  resource,
  relatedResources = [],
}: {
  resource: LibraryResource;
  relatedResources?: LibraryResource[];
}) {
  const host = (() => {
    try {
      return new URL(resource.sourceUrl).hostname.replace(/^www\./, "");
    } catch {
      return resource.sourceUrl;
    }
  })();

  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
      <nav aria-label="Breadcrumb" className="text-sm text-[#141413]/65 dark:text-[#faf9f5]/65">
        <Link href="/library" className="underline underline-offset-4 hover:text-[#c15f3c]">
          Library
        </Link>{" "}
        / <span className="capitalize">{resource.type}</span> / <span className="text-[#141413] dark:text-[#faf9f5]">{resource.name}</span>
      </nav>

      <div className="mt-6 grid gap-10 lg:grid-cols-[minmax(0,1fr)_18rem] lg:items-start">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-[#d97757]/12 px-3 py-0.5 text-xs font-semibold uppercase tracking-wide text-[#a84927] dark:bg-[#d97757]/20 dark:text-[#f0a58b]">
              {resource.type}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full border border-[#e8e6dc] bg-white px-2.5 py-0.5 text-xs font-medium text-[#141413]/75 dark:border-white/15 dark:bg-white/5 dark:text-[#faf9f5]/75">
              <ShieldCheck className="h-3.5 w-3.5 text-[#c15f3c]" aria-hidden="true" />
              {resource.verificationStatus}
            </span>
            <span className="text-xs text-[#141413]/55 dark:text-[#faf9f5]/55">
              Checked {resource.checkedAt}
            </span>
          </div>

          <h1 className="mt-3 font-serif text-3xl font-medium tracking-tight text-[#141413] sm:text-5xl dark:text-[#faf9f5]">
            {resource.name}
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#141413]/75 sm:text-lg dark:text-[#faf9f5]/75">
            {resource.summary}
          </p>

          {/* At-a-glance metadata bar */}
          <dl className="mt-6 grid grid-cols-2 gap-3 rounded-2xl border border-[#e8e6dc] bg-white p-4 text-sm sm:grid-cols-4 dark:border-white/10 dark:bg-[#1c1b19]">
            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#141413]/50 dark:text-[#faf9f5]/50">
                Type
              </dt>
              <dd className="mt-1 font-semibold capitalize">{resource.type}</dd>
            </div>
            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#141413]/50 dark:text-[#faf9f5]/50">
                Source
              </dt>
              <dd className="mt-1 font-semibold capitalize">{resource.sourceClass}</dd>
            </div>
            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#141413]/50 dark:text-[#faf9f5]/50">
                Works with
              </dt>
              <dd className="mt-1 font-semibold">{resource.compatibility.join(", ")}</dd>
            </div>
            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#141413]/50 dark:text-[#faf9f5]/50">
                Repository / Docs
              </dt>
              <dd className="mt-1 truncate">
                <a
                  href={resource.sourceUrl}
                  target="_blank"
                  rel="noreferrer"
                  data-track="resource_source_outbound"
                  className="inline-flex items-center gap-1 font-semibold text-[#c15f3c] underline underline-offset-4 hover:text-[#a84927] dark:text-[#f0a58b]"
                >
                  {resource.sourceRepository || host}
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </a>
              </dd>
            </div>
          </dl>

          <div className="mt-8 grid gap-8">
            {/* Safe first test card with 1-click Copy */}
            <section className="rounded-2xl border border-[#e8e6dc] border-l-4 border-l-[#d97757] bg-white p-5 shadow-2xs dark:border-white/10 dark:border-l-[#d97757] dark:bg-[#1c1b19]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-serif text-xl font-semibold text-[#141413] dark:text-[#faf9f5]">
                  Safe first test
                </h2>
                <CopyTextButton
                  text={resource.safeTest}
                  label="Copy test prompt"
                  trackEvent="resource_copy_safe_test"
                />
              </div>
              <p className="mt-3 leading-7 text-[#141413]/85 dark:text-[#faf9f5]/85">{resource.safeTest}</p>
            </section>

            {resource.installCommand && (
              <section className="rounded-2xl border border-[#e8e6dc] bg-white p-5 dark:border-white/10 dark:bg-[#1c1b19]">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="font-serif text-xl font-semibold">Reviewed install command</h2>
                  <CopyTextButton
                    text={resource.installCommand}
                    label="Copy command"
                    trackEvent="resource_copy_install"
                  />
                </div>
                <pre className="mt-3 overflow-x-auto rounded-xl bg-[#141413] p-4 text-sm text-[#faf9f5]">
                  <code>{resource.installCommand}</code>
                </pre>
              </section>
            )}

            <CompatibilityEvidence resource={resource} />
            <ProvenancePanel resource={resource} />

            <div className="grid gap-6 md:grid-cols-2">
              <section className="rounded-2xl border border-[#e8e6dc] bg-white p-5 dark:border-white/10 dark:bg-[#1c1b19]">
                <h2 className="font-serif text-xl font-semibold">Permissions to review</h2>
                <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-[#141413]/80 dark:text-[#faf9f5]/80">
                  {resource.permissions.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>
              <section className="rounded-2xl border border-[#e8e6dc] bg-white p-5 dark:border-white/10 dark:bg-[#1c1b19]">
                <h2 className="font-serif text-xl font-semibold">Risks and limits</h2>
                <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-[#141413]/80 dark:text-[#faf9f5]/80">
                  {resource.risks.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>
            </div>
          </div>
        </div>

        {/* Right-hand Related Picks sidebar */}
        <aside aria-label="Related picks" className="lg:sticky lg:top-20">
          <div className="rounded-2xl border border-[#e8e6dc] bg-white p-5 dark:border-white/10 dark:bg-[#1c1b19]">
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#c15f3c] dark:text-[#d97757]">
              Related picks
            </h2>
            {relatedResources.length > 0 ? (
              <ul className="mt-4 divide-y divide-[#e8e6dc] dark:divide-white/10">
                {relatedResources.map((item) => (
                  <li key={item.slug} className="py-3 first:pt-0 last:pb-0">
                    <Link
                      href={`/library/resources/${item.slug}`}
                      data-track="resource_related_pick"
                      className="group block"
                    >
                      <p className="text-sm font-semibold text-[#141413] group-hover:text-[#c15f3c] dark:text-[#faf9f5] dark:group-hover:text-[#f0a58b]">
                        {item.name}
                      </p>
                      <p className="mt-0.5 line-clamp-2 text-xs text-[#141413]/65 dark:text-[#faf9f5]/65">
                        {item.summary}
                      </p>
                      <div className="mt-1.5 flex items-center gap-2 text-[11px] font-medium text-[#141413]/55 dark:text-[#faf9f5]/55">
                        <span className="capitalize">{item.type}</span>
                        <span>·</span>
                        <span className="inline-flex items-center gap-0.5 capitalize">
                          <CheckCircle2 className="h-3 w-3 text-[#c15f3c]" aria-hidden="true" />
                          {item.sourceClass}
                        </span>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-3 text-xs text-[#141413]/65 dark:text-[#faf9f5]/65">
                Explore more reviewed Cowork plugins, skills, and MCP servers in the full catalog.
              </p>
            )}

            <div className="mt-5 border-t border-[#e8e6dc] pt-4 dark:border-white/10">
              <Link
                href="/docs/plugins-and-connectors"
                data-track="resource_sidebar_plugins_guide"
                className="block text-xs font-semibold text-[#c15f3c] underline underline-offset-4 hover:text-[#a84927] dark:text-[#f0a58b]"
              >
                Plugins vs Connectors guide →
              </Link>
              <Link
                href="/docs/mcp-servers-guide"
                data-track="resource_sidebar_mcp_guide"
                className="mt-2 block text-xs font-semibold text-[#141413]/75 underline underline-offset-4 hover:text-[#c15f3c] dark:text-[#faf9f5]/75"
              >
                Read the 3-connector safety rule →
              </Link>
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
}
