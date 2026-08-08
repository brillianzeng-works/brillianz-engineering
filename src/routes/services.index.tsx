import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { siteContentQuery } from "@/lib/site-query";
import { company as companyOf, fallbackContent, homeContent } from "@/lib/cms-types";
import { CtaBand, PageHero, SectionHeading } from "@/components/site/blocks";
import { Reveal } from "@/components/site/motion";

export const Route = createFileRoute("/services/")({
  loader: ({ context }) => context.queryClient.ensureQueryData(siteContentQuery),
  head: () => ({
    meta: [
      { title: "Engineering Services in Kenya | Brillianz Engineering Works" },
      {
        name: "description",
        content:
          "Water tower installation, solar power, plumbing, electrical works and tiling & general fittings delivered across Kenya by Brillianz Engineering Works.",
      },
      { property: "og:title", content: "Engineering Services | Brillianz Engineering Works" },
      {
        property: "og:description",
        content:
          "Five specialist service lines — water towers, solar, plumbing, electrical and finishes — under one contractor.",
      },
    ],
    links: [{ rel: "canonical", href: "/services" }],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  const { data } = useQuery({ ...siteContentQuery, initialData: fallbackContent });
  const company = companyOf(data);
  const home = homeContent(data);

  return (
    <>
      <PageHero
        image={data.services[0]?.banner_url ?? home.hero_image}
        eyebrow="Services"
        title="Engineering, solar, electrical, plumbing and finishing works"
        subtitle="Five specialist service lines, one accountable team, one standard of workmanship — across residential, commercial and institutional sites in Kenya."
        crumbs={[{ label: "Services" }]}
      />

      <section className="mx-auto max-w-6xl px-6 py-24 md:py-32">
        <div className="grid gap-16">
          {data.services.map((s, i) => (
            <Reveal key={s.slug}>
              <article
                className={`grid items-center gap-10 md:grid-cols-2 ${
                  i % 2 === 1 ? "md:[&>figure]:order-2" : ""
                }`}
              >
                <figure className="overflow-hidden rounded-xl shadow-[var(--shadow-card)]">
                  <img
                    src={s.banner_url ?? home.hero_image}
                    alt={`${s.title} — Brillianz Engineering Works`}
                    loading="lazy"
                    className="aspect-[4/3] size-full object-cover"
                  />
                </figure>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[color:var(--accent-strong)]">
                    {s.tagline}
                  </p>
                  <h2 className="mt-3 text-2xl font-black md:text-3xl">{s.title}</h2>
                  <p className="mt-4 text-base leading-relaxed text-muted-foreground">{s.summary}</p>
                  <ul className="mt-6 grid gap-2">
                    {s.features.slice(0, 4).map((f) => (
                      <li key={f} className="flex items-start gap-2 text-sm">
                        <CheckCircle2
                          className="mt-0.5 size-4 shrink-0 text-[color:var(--accent-strong)]"
                          aria-hidden="true"
                        />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Link
                    to="/services/$slug"
                    params={{ slug: s.slug }}
                    className="mt-8 inline-flex min-h-11 items-center gap-2 rounded-md bg-primary px-5 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90"
                  >
                    View {s.title} <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-t border-border bg-[color:var(--surface)] py-24">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading
            eyebrow="Common questions"
            title="Before you engage a contractor"
            align="center"
          />
          <div className="mx-auto mt-12 max-w-3xl divide-y divide-border rounded-xl border border-border bg-card">
            {data.faqs.slice(0, 6).map((f) => (
              <details key={f.question} className="group p-6">
                <summary className="cursor-pointer list-none font-semibold marker:hidden">
                  {f.question}
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{f.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CtaBand company={company} />
    </>
  );
}
