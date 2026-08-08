import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { ArrowLeft, ArrowRight, Calendar, MapPin, User } from "lucide-react";
import { siteContentQuery } from "@/lib/site-query";
import {
  categoryLabel,
  company as companyOf,
  fallbackContent,
  type SiteContent,
} from "@/lib/cms-types";
import { CtaBand, PageHero, SectionHeading } from "@/components/site/blocks";
import { Lightbox } from "@/components/site/Lightbox";

export const Route = createFileRoute("/projects/$slug")({
  loader: async ({ context, params }) => {
    const content = (await context.queryClient.ensureQueryData(siteContentQuery)) as SiteContent;
    const project = content.projects.find((p) => p.slug === params.slug);
    if (!project) throw notFound();
    return {
      title: project.title,
      description: project.seo_description ?? project.summary,
    };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Project not found" }, { name: "robots", content: "noindex" }] };
    }
    const title = `${loaderData.title} | Brillianz Engineering Works`;
    return {
      meta: [
        { title },
        { name: "description", content: loaderData.description },
        { property: "og:title", content: title },
        { property: "og:description", content: loaderData.description },
      ],
    };
  },
  component: ProjectDetail,
  notFoundComponent: () => (
    <div className="mx-auto max-w-3xl px-6 py-32 text-center">
      <h1 className="text-3xl font-black">Project not found</h1>
      <p className="mt-3 text-muted-foreground">Browse the full portfolio instead.</p>
      <Link
        to="/projects"
        className="mt-8 inline-flex min-h-11 items-center rounded-md bg-primary px-5 text-sm font-semibold text-primary-foreground"
      >
        All projects
      </Link>
    </div>
  ),
});

function ProjectDetail() {
  const { slug } = Route.useParams();
  const { data } = useQuery({ ...siteContentQuery, initialData: fallbackContent });
  const [lightbox, setLightbox] = useState<number | null>(null);

  const company = companyOf(data);
  const index = data.projects.findIndex((p) => p.slug === slug);
  const project = data.projects[index];
  if (!project) return null;

  const prev = data.projects[(index - 1 + data.projects.length) % data.projects.length]!;
  const next = data.projects[(index + 1) % data.projects.length]!;
  const gallery = project.gallery.map((url) => ({ url, kind: "image", alt: project.title }));
  const related = data.projects
    .filter((p) => p.slug !== slug && p.category === project.category)
    .slice(0, 3);

  return (
    <>
      <PageHero
        image={project.cover_url}
        eyebrow={categoryLabel(project.category)}
        title={project.title}
        subtitle={project.summary}
        crumbs={[{ label: "Projects", to: "/projects" }, { label: project.title }]}
      />

      <section className="mx-auto grid max-w-6xl gap-16 px-6 py-24 md:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] md:py-32">
        <div>
          <SectionHeading eyebrow="Project brief" title="What we delivered" />
          <p className="mt-6 whitespace-pre-line text-base leading-relaxed text-muted-foreground">
            {project.description}
          </p>

          {project.scope.length > 0 && (
            <>
              <h3 className="mt-14 text-xl font-bold">Services provided</h3>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {project.scope.map((s) => (
                  <li key={s} className="rounded-lg border border-border bg-card p-4 text-sm">
                    {s}
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>

        <aside className="h-fit rounded-xl border border-border bg-[color:var(--surface)] p-7 md:sticky md:top-28">
          <h2 className="text-xs font-semibold uppercase tracking-[0.22em] text-[color:var(--accent-strong)]">
            Project details
          </h2>
          <dl className="mt-5 grid gap-4 text-sm">
            {project.client && (
              <div className="flex items-start gap-3">
                <User className="mt-0.5 size-4 text-primary" aria-hidden="true" />
                <div>
                  <dt className="text-muted-foreground">Client</dt>
                  <dd className="font-semibold">{project.client}</dd>
                </div>
              </div>
            )}
            {project.location && (
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 size-4 text-primary" aria-hidden="true" />
                <div>
                  <dt className="text-muted-foreground">Location</dt>
                  <dd className="font-semibold">{project.location}</dd>
                </div>
              </div>
            )}
            {project.year && (
              <div className="flex items-start gap-3">
                <Calendar className="mt-0.5 size-4 text-primary" aria-hidden="true" />
                <div>
                  <dt className="text-muted-foreground">Completed</dt>
                  <dd className="font-semibold">{project.year}</dd>
                </div>
              </div>
            )}
          </dl>
          <Link
            to="/contact"
            className="mt-7 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-md bg-[image:var(--gradient-accent)] px-5 text-sm font-semibold text-accent-foreground"
          >
            Start a similar project <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </aside>
      </section>

      {gallery.length > 0 && (
        <section className="border-y border-border bg-[color:var(--surface)] py-24">
          <div className="mx-auto max-w-6xl px-6">
            <SectionHeading eyebrow="Gallery" title="Photos from site" />
            <ul className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3">
              {gallery.map((m, i) => (
                <li key={m.url}>
                  <button
                    type="button"
                    onClick={() => setLightbox(i)}
                    aria-label={`Open photo ${i + 1} from ${project.title}`}
                    className="group block w-full overflow-hidden rounded-lg"
                  >
                    <img
                      src={m.url}
                      alt={`${project.title} — site photo ${i + 1}`}
                      loading="lazy"
                      className="aspect-[4/3] size-full object-cover transition duration-500 group-hover:scale-105"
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
          </div>
        </section>
      )}

      {project.video_url && (
        <section className="mx-auto max-w-6xl px-6 py-24">
          <SectionHeading eyebrow="Video" title="Walkthrough" />
          <video
            src={project.video_url}
            poster={project.video_poster_url ?? undefined}
            controls
            preload="none"
            playsInline
            className="mt-10 w-full rounded-xl bg-black shadow-[var(--shadow-lift)]"
          />
        </section>
      )}

      {related.length > 0 && (
        <section className="mx-auto max-w-6xl px-6 py-20">
          <SectionHeading eyebrow="Related projects" title="More in this service line" />
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {related.map((p) => (
              <Link key={p.slug} to="/projects/$slug" params={{ slug: p.slug }} className="group block">
                <div className="aspect-[4/3] overflow-hidden rounded-xl">
                  <img
                    src={p.cover_url ?? ""}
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
        </section>
      )}

      <nav
        aria-label="Project navigation"
        className="mx-auto grid max-w-6xl gap-4 px-6 pb-24 sm:grid-cols-2"
      >
        <Link
          to="/projects/$slug"
          params={{ slug: prev.slug }}
          className="group rounded-xl border border-border bg-card p-6 transition hover:bg-secondary"
        >
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
            <ArrowLeft className="size-4" aria-hidden="true" /> Previous
          </span>
          <p className="mt-2 font-bold">{prev.title}</p>
        </Link>
        <Link
          to="/projects/$slug"
          params={{ slug: next.slug }}
          className="group rounded-xl border border-border bg-card p-6 text-right transition hover:bg-secondary"
        >
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
            Next <ArrowRight className="size-4" aria-hidden="true" />
          </span>
          <p className="mt-2 font-bold">{next.title}</p>
        </Link>
      </nav>

      <CtaBand company={company} />
    </>
  );
}
