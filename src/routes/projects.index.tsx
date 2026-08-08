import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useMemo, useState } from "react";
import { MapPin, Calendar } from "lucide-react";
import { siteContentQuery } from "@/lib/site-query";
import { categoryLabel, company as companyOf, fallbackContent, homeContent } from "@/lib/cms-types";
import { CtaBand, PageHero } from "@/components/site/blocks";
import { Reveal } from "@/components/site/motion";

export const Route = createFileRoute("/projects/")({
  loader: ({ context }) => context.queryClient.ensureQueryData(siteContentQuery),
  head: () => ({
    meta: [
      { title: "Projects Portfolio | Brillianz Engineering Works Kenya" },
      {
        name: "description",
        content:
          "Browse completed water tower, solar, plumbing, electrical and tiling projects delivered by Brillianz Engineering Works across Kenya.",
      },
      { property: "og:title", content: "Projects Portfolio | Brillianz Engineering Works" },
      {
        property: "og:description",
        content: "Completed engineering and construction projects across Kenya.",
      },
    ],
    links: [{ rel: "canonical", href: "/projects" }],
  }),
  component: ProjectsPage,
});

function ProjectsPage() {
  const { data } = useQuery({ ...siteContentQuery, initialData: fallbackContent });
  const company = companyOf(data);
  const home = homeContent(data);
  const [filter, setFilter] = useState<string>("all");

  const categories = useMemo(
    () => Array.from(new Set(data.projects.map((p) => p.category))),
    [data.projects],
  );
  const visible =
    filter === "all" ? data.projects : data.projects.filter((p) => p.category === filter);

  return (
    <>
      <PageHero
        image={data.projects[0]?.cover_url ?? home.hero_image}
        eyebrow="Portfolio"
        title="Projects we've delivered"
        subtitle="Elevated water towers, solar installations, plumbing networks, electrical fit-outs and finishing works — completed and commissioned."
        crumbs={[{ label: "Projects" }]}
      />

      <section className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <div className="flex flex-wrap gap-3" role="group" aria-label="Filter projects by service">
          <button
            type="button"
            onClick={() => setFilter("all")}
            aria-pressed={filter === "all"}
            className={`min-h-11 rounded-full border px-5 text-sm font-semibold transition ${
              filter === "all"
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border hover:bg-secondary"
            }`}
          >
            All projects
          </button>
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setFilter(c)}
              aria-pressed={filter === c}
              className={`min-h-11 rounded-full border px-5 text-sm font-semibold transition ${
                filter === c
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border hover:bg-secondary"
              }`}
            >
              {categoryLabel(c)}
            </button>
          ))}
        </div>

        <div className="mt-14 grid gap-10 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 3) * 70}>
              <Link
                to="/projects/$slug"
                params={{ slug: p.slug }}
                className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card shadow-[var(--shadow-card)] transition hover:-translate-y-1 hover:shadow-[var(--shadow-lift)]"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={p.cover_url ?? home.hero_image}
                    alt={`${p.title} — ${categoryLabel(p.category)} project by Brillianz Engineering Works`}
                    loading="lazy"
                    className="size-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col gap-3 p-7">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[color:var(--accent-strong)]">
                    {categoryLabel(p.category)}
                  </p>
                  <h2 className="text-lg font-bold">{p.title}</h2>
                  <p className="text-sm leading-relaxed text-muted-foreground">{p.summary}</p>
                  <div className="mt-auto flex flex-wrap gap-4 pt-3 text-xs text-muted-foreground">
                    {p.location && (
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="size-3.5" aria-hidden="true" />
                        {p.location}
                      </span>
                    )}
                    {p.year && (
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="size-3.5" aria-hidden="true" />
                        {p.year}
                      </span>
                    )}
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <CtaBand company={company} title="Want a project like these on your site?" />
    </>
  );
}
