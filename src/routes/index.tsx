import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight, ShieldCheck, Clock, Users, Star } from "lucide-react";
import { siteContentQuery } from "@/lib/site-query";
import {
  company as companyOf,
  homeContent,
  fallbackContent,
  categoryLabel,
} from "@/lib/cms-types";
import { Reveal, StatCounter } from "@/components/site/motion";
import { CtaBand, SectionHeading } from "@/components/site/blocks";

export const Route = createFileRoute("/")({
  loader: ({ context }) => context.queryClient.ensureQueryData(siteContentQuery),
  head: () => ({
    meta: [
      { title: "Brillianz Engineering Works | Engineering Solutions Across Kenya" },
      {
        name: "description",
        content:
          "Engineering, solar, electrical, plumbing, water tower and finishing contractor in Kenya. Request a site visit from Brillianz Engineering Works today.",
      },
      {
        property: "og:title",
        content: "Brillianz Engineering Works | Engineering Solutions Across Kenya",
      },
      {
        property: "og:description",
        content:
          "Water towers, solar power, plumbing, electrical works and tiling delivered by one accountable team across Kenya.",
      },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: HomePage,
});

const WHY_ICONS = [ShieldCheck, Clock, Users, Star];

function HomePage() {
  const { data } = useQuery({ ...siteContentQuery, initialData: fallbackContent });
  const company = companyOf(data);
  const home = homeContent(data);
  const featured = data.projects.filter((p) => p.featured).slice(0, 6);
  const projectList = featured.length ? featured : data.projects.slice(0, 6);

  return (
    <>
      <section className="relative isolate overflow-hidden">
        <img
          src={home.hero_image}
          alt="Elevated steel water tower installed by Brillianz Engineering Works in Kenya"
          className="absolute inset-0 size-full object-cover"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-[image:var(--gradient-hero)]" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-6xl gap-8 px-6 py-32 md:py-44">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-accent">
            {home.eyebrow}
          </p>
          <h1 className="max-w-4xl text-4xl font-black leading-[1.05] text-primary-foreground md:text-6xl">
            {home.headline}
          </h1>
          <p className="max-w-2xl text-lg leading-relaxed text-primary-foreground/85">
            {home.subheadline}
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              to="/contact"
              className="inline-flex min-h-12 items-center gap-2 rounded-md bg-[image:var(--gradient-accent)] px-6 font-semibold text-accent-foreground transition hover:brightness-105"
            >
              {home.primary_cta} <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <Link
              to="/projects"
              className="inline-flex min-h-12 items-center gap-2 rounded-md border border-primary-foreground/40 px-6 font-semibold text-primary-foreground transition hover:bg-primary-foreground/10"
            >
              {home.secondary_cta}
            </Link>
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-[color:var(--surface)]" aria-label="Company statistics">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-10 px-6 py-16 md:grid-cols-4">
          {home.stats.map((s) => (
            <StatCounter key={s.label} value={s.value} suffix={s.suffix} label={s.label} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-24 md:py-32">
        <SectionHeading
          eyebrow="Our services"
          title="One engineering team for the whole build"
          body="From water storage and solar power to the plumbing, wiring and finishes that make a building usable — delivered to a single standard."
        />
        <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {data.services.map((s, i) => (
            <Reveal key={s.slug} delay={i * 70}>
              <Link
                to="/services/$slug"
                params={{ slug: s.slug }}
                className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card shadow-[var(--shadow-card)] transition hover:-translate-y-1 hover:shadow-[var(--shadow-lift)]"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={s.banner_url ?? home.hero_image}
                    alt={`${s.title} by Brillianz Engineering Works`}
                    loading="lazy"
                    className="size-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col gap-3 p-7">
                  <h3 className="text-lg font-bold">{s.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{s.summary}</p>
                  <span className="mt-auto inline-flex items-center gap-2 text-sm font-semibold text-[color:var(--accent-strong)]">
                    Explore service <ArrowRight className="size-4" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-[color:var(--surface-deep)] py-24 text-primary-foreground md:py-32">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-accent">
                Featured work
              </p>
              <h2 className="mt-3 text-3xl font-black md:text-4xl">
                Projects delivered across Kenya
              </h2>
            </div>
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:underline"
            >
              View all projects <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>

          <ul className="mt-14 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-6 [scrollbar-width:thin]">
            {projectList.map((p) => (
              <li key={p.slug} className="w-[85%] shrink-0 snap-start sm:w-[45%] lg:w-[31%]">
                <Link to="/projects/$slug" params={{ slug: p.slug }} className="group block">
                  <div className="aspect-[4/5] overflow-hidden rounded-xl">
                    <img
                      src={p.cover_url ?? home.hero_image}
                      alt={`${p.title} — ${categoryLabel(p.category)} project`}
                      loading="lazy"
                      className="size-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>
                  <p className="mt-4 text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                    {categoryLabel(p.category)}
                  </p>
                  <h3 className="mt-2 font-bold">{p.title}</h3>
                  <p className="mt-1 text-sm text-primary-foreground/70">{p.summary}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-24 md:py-32">
        <SectionHeading
          eyebrow="Why choose us"
          title="Engineering discipline on every site"
          align="center"
        />
        <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {home.why.map((w, i) => {
            const Icon = WHY_ICONS[i % WHY_ICONS.length]!;
            return (
              <Reveal key={w.title} delay={i * 70}>
                <div className="h-full rounded-xl border border-border bg-card p-7 shadow-[var(--shadow-card)]">
                  <span className="grid size-11 place-items-center rounded-md bg-secondary text-primary">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 font-bold">{w.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{w.body}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section className="border-y border-border bg-[color:var(--surface)] py-24 md:py-32">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading eyebrow="Testimonials" title="What our clients say" />
          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {data.testimonials.slice(0, 3).map((t, i) => (
              <Reveal key={t.name} delay={i * 70}>
                <blockquote className="h-full rounded-xl border border-border bg-card p-7 shadow-[var(--shadow-card)]">
                  <div className="flex gap-1" aria-label={`${t.rating} out of 5 stars`}>
                    {Array.from({ length: t.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="size-4 fill-[color:var(--accent)] text-[color:var(--accent)]"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <p className="mt-4 text-sm leading-relaxed">“{t.quote}”</p>
                  <footer className="mt-5 text-sm font-semibold text-primary">
                    {t.name}
                    {t.role && <span className="font-normal text-muted-foreground"> · {t.role}</span>}
                  </footer>
                </blockquote>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand company={company} />
    </>
  );
}
