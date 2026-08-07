import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, MessageCircle, Phone } from "lucide-react";
import { seedSettings, seedServices, seedProjects, seedTestimonials } from "@/data/content";

type Company = {
  name: string;
  phone: string;
  whatsapp: string;
  service_area: string;
  hours: string;
};
type Home = {
  eyebrow: string;
  headline: string;
  subheadline: string;
  primary_cta: string;
  secondary_cta: string;
  hero_image: string;
  stats: { label: string; value: number; suffix: string }[];
};
const company = seedSettings.find((s) => s.key === "company")!.value as unknown as Company;
const home = seedSettings.find((s) => s.key === "home")!.value as unknown as Home;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Brillianz Engineering Works | Water Towers, Solar & Plumbing in Kenya" },
      {
        name: "description",
        content:
          "Kenyan engineering contractor for elevated steel water towers, solar power, plumbing, electrical installations and tiling. Request a site visit today.",
      },
      { property: "og:title", content: "Brillianz Engineering Works | Engineering that holds up" },
      {
        property: "og:description",
        content:
          "Water towers, solar power, plumbing, electrical works and tiling delivered by one team across Kenya.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <main>
      <section className="relative isolate overflow-hidden">
        <img
          src={home.hero_image as string}
          alt="Elevated steel water tower installed by Brillianz Engineering Works"
          className="absolute inset-0 size-full object-cover"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-[image:var(--gradient-hero)]" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-6xl gap-8 px-6 py-28 md:py-40">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">{home.eyebrow}</p>
          <h1 className="max-w-3xl text-4xl font-black leading-[1.05] text-primary-foreground md:text-6xl">
            {home.headline}
          </h1>
          <p className="max-w-2xl text-lg text-primary-foreground/85">{home.subheadline}</p>
          <div className="flex flex-wrap gap-4">
            <Link
              to="/contact"
              className="inline-flex min-h-11 items-center gap-2 rounded-md bg-[image:var(--gradient-accent)] px-6 font-semibold text-accent-foreground"
            >
              {home.primary_cta} <ArrowRight className="size-4" />
            </Link>
            <Link
              to="/projects"
              className="inline-flex min-h-11 items-center gap-2 rounded-md border border-primary-foreground/40 px-6 font-semibold text-primary-foreground"
            >
              {home.secondary_cta}
            </Link>
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-surface">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-6 py-14 md:grid-cols-4">
          {(home.stats as { label: string; value: number; suffix: string }[]).map((s) => (
            <div key={s.label}>
              <p className="text-4xl font-black text-primary">
                {s.value}
                {s.suffix}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-24">
        <h2 className="max-w-2xl text-3xl font-black md:text-4xl">What we build</h2>
        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {seedServices.map((s) => (
            <Link
              key={s.slug}
              to="/services/$slug"
              params={{ slug: s.slug }}
              className="group overflow-hidden rounded-xl border border-border bg-card shadow-[var(--shadow-card)] transition hover:shadow-[var(--shadow-lift)]"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={s.banner_url}
                  alt={`${s.title} by Brillianz Engineering Works`}
                  loading="lazy"
                  className="size-full object-cover transition duration-500 group-hover:scale-105"
                />
              </div>
              <div className="space-y-2 p-6">
                <h3 className="text-lg font-bold">{s.title}</h3>
                <p className="text-sm text-muted-foreground">{s.summary}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-[color:var(--surface-deep)] py-24 text-primary-foreground">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="text-3xl font-black md:text-4xl">Recent projects</h2>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {seedProjects
              .filter((p) => p.featured)
              .slice(0, 3)
              .map((p) => (
                <Link key={p.slug} to="/projects/$slug" params={{ slug: p.slug }} className="group block">
                  <div className="aspect-[4/5] overflow-hidden rounded-xl">
                    <img
                      src={p.cover_url}
                      alt={p.title}
                      loading="lazy"
                      className="size-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>
                  <h3 className="mt-4 font-bold">{p.title}</h3>
                  <p className="text-sm text-primary-foreground/70">{p.summary}</p>
                </Link>
              ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-24">
        <h2 className="text-3xl font-black md:text-4xl">What clients say</h2>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {seedTestimonials.map((t) => (
            <blockquote key={t.name} className="rounded-xl border border-border bg-card p-6 shadow-[var(--shadow-card)]">
              <p className="text-sm leading-relaxed">“{t.quote}”</p>
              <footer className="mt-4 text-sm font-semibold text-primary">
                {t.name} <span className="font-normal text-muted-foreground">· {t.role}</span>
              </footer>
            </blockquote>
          ))}
        </div>
      </section>

      <section className="border-t border-border bg-surface py-20">
        <div className="mx-auto grid max-w-6xl gap-6 px-6 md:grid-cols-[minmax(0,1fr)_auto] md:items-center">
          <div>
            <h2 className="text-3xl font-black">Have a site that needs engineering done properly?</h2>
            <p className="mt-2 text-muted-foreground">
              Talk to {company.name} — {company.service_area}. {company.hours}.
            </p>
          </div>
          <div className="flex flex-wrap gap-4">
            <a
              href={`tel:${company.whatsapp}`}
              className="inline-flex min-h-11 items-center gap-2 rounded-md bg-primary px-6 font-semibold text-primary-foreground"
            >
              <Phone className="size-4" /> {company.phone}
            </a>
            <a
              href={`https://wa.me/${(company.whatsapp ?? "").replace(/\D/g, "")}`}
              className="inline-flex min-h-11 items-center gap-2 rounded-md bg-[image:var(--gradient-accent)] px-6 font-semibold text-accent-foreground"
            >
              <MessageCircle className="size-4" /> WhatsApp us
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
