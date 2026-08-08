import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { siteContentQuery } from "@/lib/site-query";
import {
  categoryLabel,
  company as companyOf,
  fallbackContent,
  type SiteContent,
} from "@/lib/cms-types";
import { CtaBand, PageHero, SectionHeading } from "@/components/site/blocks";
import { Reveal } from "@/components/site/motion";
import { Lightbox } from "@/components/site/Lightbox";

export const Route = createFileRoute("/services/$slug")({
  loader: async ({ context, params }) => {
    const content = (await context.queryClient.ensureQueryData(siteContentQuery)) as SiteContent;
    const service = content.services.find((s) => s.slug === params.slug);
    if (!service) throw notFound();
    return { title: service.title, description: service.seo_description ?? service.summary };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Service not found" }, { name: "robots", content: "noindex" }] };
    }
    const title = `${loaderData.title} in Kenya | Brillianz Engineering Works`;
    return {
      meta: [
        { title },
        { name: "description", content: loaderData.description },
        { property: "og:title", content: title },
        { property: "og:description", content: loaderData.description },
      ],
    };
  },
  component: ServiceDetail,
  notFoundComponent: () => (
    <div className="mx-auto max-w-3xl px-6 py-32 text-center">
      <h1 className="text-3xl font-black">Service not found</h1>
      <p className="mt-3 text-muted-foreground">
        That service page doesn't exist. See everything we offer instead.
      </p>
      <Link
        to="/services"
        className="mt-8 inline-flex min-h-11 items-center rounded-md bg-primary px-5 text-sm font-semibold text-primary-foreground"
      >
        All services
      </Link>
    </div>
  ),
});

function ServiceDetail() {
  const { slug } = Route.useParams();
  const { data } = useQuery({ ...siteContentQuery, initialData: fallbackContent });
  const [lightbox, setLightbox] = useState<number | null>(null);

  const company = companyOf(data);
  const service = data.services.find((s) => s.slug === slug);
  if (!service) return null;

  const cat = service.media_category ?? service.slug;
  const gallery = data.media
    .filter((m) => m.kind === "image" && m.category === cat)
    .slice(0, 12);
  const related = data.projects.filter((p) => p.category === cat).slice(0, 3);
  const others = data.services.filter((s) => s.slug !== slug);

  return (
    <>
      <PageHero
        image={service.banner_url}
        eyebrow={service.tagline}
        title={service.title}
        subtitle={service.summary}
        crumbs={[{ label: "Services", to: "/services" }, { label: service.title }]}
      />

      <section className="mx-auto grid max-w-6xl gap-16 px-6 py-24 md:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] md:py-32">
        <div>
          <SectionHeading eyebrow="Overview" title={`What ${service.title} covers`} />
          <p className="mt-6 whitespace-pre-line text-base leading-relaxed text-muted-foreground">
            {service.description}
          </p>

          <h3 className="mt-14 text-xl font-bold">Scope of work &amp; benefits</h3>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {service.features.map((f) => (
              <li
                key={f}
                className="flex items-start gap-3 rounded-lg border border-border bg-card p-4 text-sm"
              >
                <CheckCircle2
                  className="mt-0.5 size-4 shrink-0 text-[color:var(--accent-strong)]"
                  aria-hidden="true"
                />
                {f}
              </li>
            ))}
          </ul>
        </div>

        <aside className="h-fit rounded-xl border border-border bg-[color:var(--surface)] p-7 md:sticky md:top-28">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[color:var(--accent-strong)]">
            Get a quotation
          </p>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            Share your site details and we'll come out, measure up and quote {service.title.toLowerCase()}.
          </p>
          <Link
            to="/contact"
            className="mt-6 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-md bg-[image:var(--gradient-accent)] px-5 text-sm font-semibold text-accent-foreground"
          >
            Request a quote <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
          <a
            href={`tel:${company.phone.replace(/\s/g, "")}`}
            className="mt-3 inline-flex min-h-11 w-full items-center justify-center rounded-md border border-border px-5 text-sm font-semibold"
          >
            {company.phone}
          </a>
          <p className="mt-6 text-xs text-muted-foreground">{company.hours}</p>
        </aside>
      </section>

      {service.process.length > 0 && (
        <section className="border-y border-border bg-[color:var(--surface)] py-24">
          <div className="mx-auto max-w-6xl px-6">
            <SectionHeading eyebrow="How it works" title="Our typical workflow" />
            <ol className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
              {service.process.map((p, i) => (
                <Reveal key={p.title} delay={i * 70}>
                  <li className="h-full rounded-xl border border-border bg-card p-7 shadow-[var(--shadow-card)]">
                    <span className="text-3xl font-black text-[color:var(--accent-strong)]">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="mt-4 font-bold">{p.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.body}</p>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>
      )}

      {service.video_url && (
        <section className="mx-auto max-w-6xl px-6 py-24">
          <SectionHeading eyebrow="On site" title={`${service.title} in action`} />
          <video
            src={service.video_url}
            poster={service.video_poster_url ?? undefined}
            controls
            preload="none"
            playsInline
            className="mt-10 w-full rounded-xl bg-black shadow-[var(--shadow-lift)]"
          />
        </section>
      )}

      {gallery.length > 0 && (
        <section className="mx-auto max-w-6xl px-6 py-24">
          <SectionHeading eyebrow="Gallery" title={`${service.title} photos`} />
          <ul className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
            {gallery.map((m, i) => (
              <li key={m.url}>
                <button
                  type="button"
                  onClick={() => setLightbox(i)}
                  className="group block w-full overflow-hidden rounded-lg"
                  aria-label={`Open photo ${i + 1} of ${service.title}`}
                >
                  <img
                    src={m.url}
                    alt={m.alt ?? `${service.title} work by Brillianz Engineering Works`}
                    loading="lazy"
                    className="aspect-square size-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </button>
              </li>
            ))}
          </ul>
          <Lightbox
            items={gallery}
            index={lightbox}
            onClose={() => setLightbox(null)}
            onIndexChange={setLightbox}
          />
        </section>
      )}

      {related.length > 0 && (
        <section className="bg-[color:var(--surface)] py-24">
          <div className="mx-auto max-w-6xl px-6">
            <SectionHeading eyebrow="Related work" title="Projects in this service line" />
            <div className="mt-12 grid gap-8 md:grid-cols-3">
              {related.map((p) => (
                <Link
                  key={p.slug}
                  to="/projects/$slug"
                  params={{ slug: p.slug }}
                  className="group block"
                >
                  <div className="aspect-[4/3] overflow-hidden rounded-xl">
                    <img
                      src={p.cover_url ?? service.banner_url ?? ""}
                      alt={`${p.title} — ${categoryLabel(p.category)}`}
                      loading="lazy"
                      className="size-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>
                  <h3 className="mt-4 font-bold">{p.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{p.summary}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="mx-auto max-w-6xl px-6 py-20">
        <h2 className="text-sm font-semibold uppercase tracking-[0.22em] text-muted-foreground">
          Other services
        </h2>
        <ul className="mt-6 flex flex-wrap gap-3">
          {others.map((s) => (
            <li key={s.slug}>
              <Link
                to="/services/$slug"
                params={{ slug: s.slug }}
                className="inline-flex min-h-11 items-center rounded-full border border-border px-5 text-sm font-semibold transition hover:bg-secondary hover:text-primary"
              >
                {s.title}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <CtaBand company={company} title={`Need ${service.title.toLowerCase()} done properly?`} />
    </>
  );
}
