import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { siteURL } from "@/lib/site";
import { videoChapters } from "@/lib/video-chapters";
import { videoGuides, videoSections, videoRuntime, videoPath, videoPlayer, videoSource, videoThumbnail } from "@/lib/videos";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return videoGuides.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const video = videoGuides.find((entry) => entry.slug === slug);
  if (!video) return {};
  const url = `${siteURL}${videoPath(video)}`;
  const image = { url: videoThumbnail(video), width: 480, height: 360, alt: video.originalTitle };
  const { title, description } = video;
  return {
    title: { absolute: `${title} | Coworks.dev` },
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, type: "website", images: [image], videos: [{ url: videoPlayer(video) }] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export default async function VideoPage({ params }: Props) {
  const { slug } = await params;
  const video = videoGuides.find((entry) => entry.slug === slug);
  if (!video) notFound();
  const url = `${siteURL}${videoPath(video)}`;
  const section = videoSections.find((entry) => entry.id === video.section)!;
  const chapters = videoChapters[video.id] ?? [];
  const other = videoGuides.filter((entry) => entry.slug !== slug);
  const related = [...other.filter((entry) => entry.section === video.section), ...other.filter((entry) => entry.section !== video.section)].slice(0, 4);
  const schema = {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    "@id": `${url}#video`,
    name: video.originalTitle,
    description: video.description,
    thumbnailUrl: [videoThumbnail(video)],
    uploadDate: video.published,
    duration: `PT${video.duration}S`,
    inLanguage: video.language ?? "en",
    embedUrl: videoPlayer(video),
    url,
    publisher: { "@type": "Organization", name: video.publisher },
  };
  const published = new Intl.DateTimeFormat("en", { dateStyle: "medium", timeZone: "UTC" }).format(new Date(video.published.slice(0, 10) + "T00:00:00Z"));
  return (
    <main className="mx-auto max-w-5xl px-4 py-7 sm:px-6 sm:py-10 lg:px-8">
      <BreadcrumbJsonLd items={[{ name: "Home", url: siteURL }, { name: "Videos", url: `${siteURL}/videos` }, { name: video.title, url }]} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <nav aria-label="Video library" className="flex flex-wrap gap-2 text-sm">
        <Link href="/videos" className="font-semibold underline underline-offset-4">All videos</Link>
        <span aria-hidden="true">/</span>
        <Link href={`/videos#${section.id}`} className="underline underline-offset-4">{section.label}</Link>
      </nav>
      <h1 className="mt-3 font-serif text-3xl font-medium tracking-tight sm:text-4xl">{video.title}</h1>
      <div className="relative mt-4 aspect-video overflow-hidden rounded-2xl bg-black">
        <iframe
          className="absolute inset-0 block h-full w-full"
          width={960}
          height={540}
          src={videoPlayer(video)}
          title={video.originalTitle}
          allow="encrypted-media; picture-in-picture; fullscreen"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      </div>
      <div className="mt-3 flex flex-wrap justify-between gap-x-4 gap-y-1 text-sm">
        <p className="opacity-75">{video.publisher} · {video.kind === "official" ? "Official" : "Community"} · {videoRuntime(video.duration)} · <time dateTime={video.published}>{published}</time>{video.language === "pt" ? " · Portuguese audio" : ""}</p>
        <a href={videoSource(video)} data-track="video_youtube_outbound" className="font-semibold text-[#c15f3c] underline underline-offset-4 dark:text-[#f0a58b]">Watch on YouTube</a>
      </div>
      <p className="mt-5 max-w-3xl text-lg leading-relaxed opacity-80">{video.description}</p>
      <p className="mt-2 text-sm"><a href={`/knowledge/video-${video.slug}.md`} rel="nofollow" data-track="video_markdown_click" className="underline underline-offset-4">Read these video notes as Markdown</a></p>
      <div className="mt-8 grid gap-8 border-t border-[#e8e6dc] pt-7 dark:border-white/15 md:grid-cols-[minmax(0,1fr)_minmax(14rem,0.42fr)]">
        <div className="space-y-7">
          <section className="rounded-2xl border border-[#e8e6dc] bg-white p-5 dark:border-white/10 dark:bg-[#1c1b19]">
            <h2 className="font-serif text-xl font-semibold">What to look for</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed">{video.takeaways.map((point) => <li key={point}>{point}</li>)}</ul>
          </section>
          {chapters.length > 0 && (
            <section className="rounded-2xl border border-[#e8e6dc] bg-white p-5 dark:border-white/10 dark:bg-[#1c1b19]">
              <h2 className="font-serif text-xl font-semibold">Video chapters</h2>
              <p className="mt-1 text-sm opacity-75">Open a timestamp on YouTube.</p>
              <ol className="mt-3 divide-y divide-[#e8e6dc] border-y border-[#e8e6dc] dark:divide-white/10 dark:border-white/10">
                {chapters.map((chapter) => (
                  <li key={chapter.seconds}>
                    <a className="flex gap-3 py-2 underline-offset-4 hover:underline" data-track="video_chapter_click" href={`${videoSource(video)}&t=${chapter.seconds}s`}>
                      <span className="min-w-12 tabular-nums font-semibold text-[#c15f3c] dark:text-[#f0a58b]">{videoRuntime(chapter.seconds)}</span>{chapter.label}
                    </a>
                  </li>
                ))}
              </ol>
            </section>
          )}
          <section className="rounded-2xl border border-[#e8e6dc] border-l-4 border-l-[#d97757] bg-white p-5 dark:border-white/10 dark:border-l-[#d97757] dark:bg-[#1c1b19]">
            <h2 className="font-serif text-xl font-semibold">Try it after watching</h2>
            <p className="mt-2 leading-relaxed">{video.exercise}</p>
          </section>
        </div>
        <aside className="space-y-6">
          <section className="rounded-2xl border border-[#e8e6dc] bg-white p-5 dark:border-white/10 dark:bg-[#1c1b19]">
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#c15f3c] dark:text-[#d97757]">Follow the written guides</h2>
            <ul className="mt-3 space-y-2 text-sm">{video.docs.map((doc) => <li key={doc.href}><Link href={doc.href} data-track="video_related_doc" className="underline underline-offset-4 hover:text-[#c15f3c]">{doc.label}</Link></li>)}</ul>
          </section>
          <section className="rounded-2xl border border-[#e8e6dc] bg-white p-5 dark:border-white/10 dark:bg-[#1c1b19]">
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#c15f3c] dark:text-[#d97757]">More videos</h2>
            <ul className="mt-3 space-y-2 text-sm">{related.map((entry) => <li key={entry.slug}><Link href={videoPath(entry)} data-track="video_related_video" className="underline underline-offset-4 hover:text-[#c15f3c]">{entry.title}</Link></li>)}</ul>
          </section>
        </aside>
      </div>
    </main>
  );
}
