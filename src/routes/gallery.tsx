import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useMemo, useState } from "react";
import { Play } from "lucide-react";
import { siteContentQuery } from "@/lib/site-query";
import { categoryLabel, company as companyOf, fallbackContent, homeContent } from "@/lib/cms-types";
import { CtaBand, PageHero } from "@/components/site/blocks";
import { Lightbox } from "@/components/site/Lightbox";

export const Route = createFileRoute("/gallery")({
  loader: ({ context }) => context.queryClient.ensureQueryData(siteContentQuery),
  head: () => ({
    meta: [
      { title: "Photo & Video Gallery | Brillianz Engineering Works Kenya" },
      {
        name: "description",
        content:
          "Site photos and videos of water towers, solar installations, plumbing, electrical works and tiling completed by Brillianz Engineering Works in Kenya.",
      },
      { property: "og:title", content: "Photo & Video Gallery | Brillianz Engineering Works" },
      {
        property: "og:description",
        content: "Real site photography and video from our Kenyan engineering projects.",
      },
    ],
    links: [{ rel: "canonical", href: "/gallery" }],
  }),
  component: GalleryPage,
});

function GalleryPage() {
  const { data } = useQuery({ ...siteContentQuery, initialData: fallbackContent });
  const company = companyOf(data);
  const home = homeContent(data);
  const [tab, setTab] = useState<"photos" | "videos">("photos");
  const [filter, setFilter] = useState("all");
  const [lightbox, setLightbox] = useState<number | null>(null);

  const photos = useMemo(() => data.media.filter((m) => m.kind === "image"), [data.media]);
  const videos = useMemo(() => data.media.filter((m) => m.kind === "video"), [data.media]);
  const source = tab === "photos" ? photos : videos;
  const categories = useMemo(
    () => Array.from(new Set(source.map((m) => m.category))),
    [source],
  );
  const items = filter === "all" ? source : source.filter((m) => m.category === filter);

  const switchTab = (next: "photos" | "videos") => {
    setTab(next);
    setFilter("all");
    setLightbox(null);
  };

  return (
    <>
      <PageHero
        image={home.hero_image}
        eyebrow="Gallery"
        title="Our work, photographed on site"
        subtitle="Every image and clip here is from a real Brillianz Engineering Works site — no stock photography."
        crumbs={[{ label: "Gallery" }]}
      />

      <section className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <div className="flex flex-wrap items-center gap-3">
          <div
            role="tablist"
            aria-label="Gallery media type"
            className="inline-flex rounded-full border border-border p-1"
          >
            {(["photos", "videos"] as const).map((t) => (
              <button
                key={t}
                type="button"
                role="tab"
                aria-selected={tab === t}
                onClick={() => switchTab(t)}
                className={`min-h-10 rounded-full px-5 text-sm font-semibold capitalize transition ${
                  tab === t ? "bg-primary text-primary-foreground" : "hover:bg-secondary"
                }`}
              >
                {t} ({t === "photos" ? photos.length : videos.length})
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Filter by category">
          <button
            type="button"
            onClick={() => setFilter("all")}
            aria-pressed={filter === "all"}
            className={`min-h-10 rounded-full border px-4 text-xs font-semibold uppercase tracking-wide transition ${
              filter === "all" ? "border-primary bg-secondary text-primary" : "border-border"
            }`}
          >
            All
          </button>
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setFilter(c)}
              aria-pressed={filter === c}
              className={`min-h-10 rounded-full border px-4 text-xs font-semibold uppercase tracking-wide transition ${
                filter === c ? "border-primary bg-secondary text-primary" : "border-border"
              }`}
            >
              {categoryLabel(c)}
            </button>
          ))}
        </div>

        {tab === "photos" ? (
          <div className="mt-12 columns-2 gap-4 md:columns-3 lg:columns-4">
            {items.map((m, i) => (
              <button
                key={m.url}
                type="button"
                onClick={() => setLightbox(i)}
                aria-label={`Open photo ${i + 1}`}
                className="group mb-4 block w-full overflow-hidden rounded-lg break-inside-avoid"
              >
                <img
                  src={m.url}
                  alt={
                    m.alt ??
                    `${categoryLabel(m.category)} work by Brillianz Engineering Works in Kenya`
                  }
                  loading="lazy"
                  className="w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                />
              </button>
            ))}
          </div>
        ) : (
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {items.map((m, i) => (
              <button
                key={m.url}
                type="button"
                onClick={() => setLightbox(i)}
                className="group relative overflow-hidden rounded-xl text-left"
                aria-label={`Play video: ${m.title ?? categoryLabel(m.category)}`}
              >
                <img
                  src={m.poster_url ?? home.hero_image}
                  alt={m.alt ?? m.title ?? "Video thumbnail"}
                  loading="lazy"
                  className="aspect-video w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <span className="absolute inset-0 grid place-items-center bg-black/35">
                  <span className="grid size-14 place-items-center rounded-full bg-[image:var(--gradient-accent)] text-accent-foreground">
                    <Play className="size-6" aria-hidden="true" />
                  </span>
                </span>
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-4 text-sm font-semibold text-white">
                  {m.title ?? categoryLabel(m.category)}
                </span>
              </button>
            ))}
          </div>
        )}

        {items.length === 0 && (
          <p className="mt-16 text-center text-muted-foreground">
            No media in this category yet.
          </p>
        )}

        <Lightbox
          items={items}
          index={lightbox}
          onClose={() => setLightbox(null)}
          onIndexChange={setLightbox}
        />
      </section>

      <CtaBand company={company} />
    </>
  );
}
