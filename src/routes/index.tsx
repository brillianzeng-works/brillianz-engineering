import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import {
  ArrowRight,
  ShieldCheck,
  Clock,
  Users,
  Star,
  Phone,
  MessageCircle,
  CheckCircle2,
  HardHat,
  Wrench,
  Building2,
} from "lucide-react";
import { siteContentQuery } from "@/lib/site-query";
import {
  company as companyOf,
  homeContent,
  fallbackContent,
  categoryLabel,
  waLink,
  telLink,
  SITE_URL,
} from "@/lib/cms-types";
import { Reveal, StatCounter } from "@/components/site/motion";
import { CtaBand, SectionHeading } from "@/components/site/blocks";

export const Route = createFileRoute("/")({
  loader: ({ context }) => context.queryClient.ensureQueryData(siteContentQuery),
  head: () => ({
    meta: [
      { title: "Brillianz Engineering Works | Engineering Contractor in Eldoret" },
      {
        name: "description",
        content:
          "Professional engineering and construction solutions in Eldoret, Kenya — water towers, solar installation, plumbing, electrical works and tiling. Get a quote today.",
      },
      {
        property: "og:title",
        content: "Brillianz Engineering Works | Engineering Contractor in Eldoret",
      },
      {
        property: "og:description",
        content:
          "Water towers, solar power, plumbing, electrical works and tiling delivered by one accountable team from Eldoret, Kenya.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: SITE_URL + "/" },
    ],
    links: [{ rel: "canonical", href: SITE_URL + "/" }],
  }),
  component: HomePage,
});

const WHY_ICONS = [ShieldCheck, Clock, Users, Star];
const TRUST_ICONS = [CheckCircle2, ShieldCheck, HardHat, Wrench, Users, Building2];

function HomePage() {
  const { data } = useQuery({ ...siteContentQuery, initialData: fallbackContent });
  const company = companyOf(data);
  const home = homeContent(data);
  const featured = data.projects.filter((p) => p.featured).slice(0, 6);
  const projectList = featured.length ? featured : data.projects.slice(0, 6);
  const trust = home.trust ?? [];
  const stats = home.stats ?? [];
  const recent = data.media
    .filter((m) => m.kind === "image")
    .slice()
    .sort((a, b) => Number(b.featured ?? false) - Number(a.featured ?? false))
    .slice(0, 8);
  const faqs = data.faqs.slice(0, 6);

  return (
    <>
      <section className="relative isolate overflow-hidden">
        <img
          src={home.hero_image}
          alt="Elevated steel water tower installed by Brillianz Engineering Works in Eldoret, Kenya"
          className="absolute inset-0 size-full object-cover"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-[image:var(--gradient-hero)]" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-6xl gap-7 px-6 py-28 md:py-40">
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
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-primary-foreground/85">
            <a
              href={telLink(company.phone)}
              className="inline-flex min-h-11 items-center gap-2 font-semibold hover:text-accent"
            >
              <Phone className="size-4" aria-hidden="true" /> {company.phone}
            </a>
            <a
              href={waLink(company.whatsapp)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 font-semibold hover:text-accent"
            >
              <MessageCircle className="size-4" aria-hidden="true" /> WhatsApp us
            </a>
            <span className="text-primary-foreground/70">{company.hours}</span>
          </div>
        </div>
      </section>

      {trust.length > 0 && (
        <section
          className="border-b border-border bg-[color:var(--surface)]"
          aria-label="What we stand for"
        >
          <ul className="mx-auto grid max-w-6xl gap-5 px-6 py-12 sm:grid-cols-2 lg:grid-cols-3">
            {trust.map((t, i) => {
              const Icon = TRUST_ICONS[i % TRUST_ICONS.length]!;
              return (
                <li key={t} className="flex items-center gap-3 text-sm font-semibold">
                  <Icon className="size-5 shrink-0 text-[color:var(--accent-strong)]" aria-hidden="true" />
                  {t}
                </li>
              );
            })}
          </ul>
        </section>
      )}

      {stats.length > 0 && (
        <section className="border-b border-border bg-background" aria-label="Company statistics">
          <div className="mx-auto grid max-w-6xl grid-cols-2 gap-10 px-6 py-16 md:grid-cols-4">
            {stats.map((s) => (
              <StatCounter key={s.label} value={s.value} suffix={s.suffix} label={s.label} />
            ))}
          </div>
        </section>
      )}

      <section className="mx-auto max-w-6xl px-6 py-24 md:py-32">
        <SectionHeading
          eyebrow="Why choose Brillianz Engineering Works"
          title="One engineering team for the whole build"
          body="From water storage and solar power to the plumbing, wiring and finishes that make a building usable — delivered to a single standard across Eldoret and beyond."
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
        <div className="mt-12 flex flex-wrap gap-4">
          <Link
            to="/contact"
            className="inline-flex min-h-12 items-center gap-2 rounded-md bg-primary px-6 font-semibold text-primary-foreground transition hover:bg-primary/90"
          >
            Get a quote <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
          <Link
            to="/about"
            className="inline-flex min-h-12 items-center rounded-md border border-border px-6 font-semibold transition hover:bg-secondary"
          >
            About our team
          </Link>
        </div>
      </section>

      <section className="border-y border-border bg-[color:var(--surface)] py-24 md:py-32">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading
            eyebrow="Our services"
            title="Engineering services in Eldoret and across Kenya"
            body="Water towers, solar installation, plumbing, electrical works and tiling for residential and commercial clients."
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
                      alt={`${s.title} by Brillianz Engineering Works in Eldoret, Kenya`}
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
        </div>
      </section>

      <section className="bg-[color:var(--surface-deep)] py-24 text-primary-foreground md:py-32">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-accent">
                Featured projects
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
                      alt={`${p.title} — ${categoryLabel(p.category)} project by Brillianz Engineering Works`}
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

      {recent.length > 0 && (
        <section className="mx-auto max-w-6xl px-6 py-24 md:py-32">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              eyebrow="Recent work"
              title="Straight from our sites"
              body="Photographs from live installations and completed handovers."
            />
            <Link
              to="/gallery"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[color:var(--accent-strong)] hover:underline"
            >
              Open the gallery <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
          <ul className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4">
            {recent.map((m) => (
              <li key={m.url} className="overflow-hidden rounded-lg">
                <img
                  src={m.url}
                  alt={m.alt ?? m.title ?? "Brillianz Engineering Works site photograph"}
                  loading="lazy"
                  decoding="async"
                  className="aspect-square size-full object-cover transition duration-500 hover:scale-105"
                />
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="border-y border-border bg-[color:var(--surface)] py-24 md:py-32">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading
            eyebrow="Testimonials"
            title={home.trust_title ?? "Why clients trust us"}
            {...(home.trust_body ? { body: home.trust_body } : {})}
          />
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

      {faqs.length > 0 && (
        <section className="mx-auto max-w-3xl px-6 py-24 md:py-32">
          <SectionHeading eyebrow="FAQ" title="Questions clients ask us" align="center" />
          <div className="mt-12 grid gap-4">
            {faqs.map((f) => (
              <details
                key={f.question}
                className="group rounded-xl border border-border bg-card px-6 py-5 shadow-[var(--shadow-card)]"
              >
                <summary className="cursor-pointer list-none text-base font-bold marker:hidden focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary">
                  {f.question}
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{f.answer}</p>
              </details>
            ))}
          </div>
          <p className="mt-10 text-center text-sm text-muted-foreground">
            Still have a question?{" "}
            <Link to="/contact" className="font-semibold text-primary underline">
              Send it to our team
            </Link>
            .
          </p>
        </section>
      )}

      <CtaBand company={company} title="Ready for a quotation on your project?" />
    </>
  );
}
