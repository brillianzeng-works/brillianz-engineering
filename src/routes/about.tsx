import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { CheckCircle2 } from "lucide-react";
import { siteContentQuery } from "@/lib/site-query";
import { aboutContent, company as companyOf, fallbackContent } from "@/lib/cms-types";
import { CtaBand, PageHero, SectionHeading } from "@/components/site/blocks";
import { Reveal, StatCounter } from "@/components/site/motion";
import { homeContent } from "@/lib/cms-types";

export const Route = createFileRoute("/about")({
  loader: ({ context }) => context.queryClient.ensureQueryData(siteContentQuery),
  head: () => ({
    meta: [
      { title: "About Brillianz Engineering Works | Kenyan Engineering Contractor" },
      {
        name: "description",
        content:
          "Meet the team behind Brillianz Engineering Works — a Kenyan contractor delivering water towers, solar, plumbing, electrical and finishing works with engineering discipline.",
      },
      { property: "og:title", content: "About Brillianz Engineering Works" },
      {
        property: "og:description",
        content:
          "Our story, values and certifications as a Kenyan engineering and construction contractor.",
      },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

function AboutPage() {
  const { data } = useQuery({ ...siteContentQuery, initialData: fallbackContent });
  const about = aboutContent(data);
  const home = homeContent(data);
  const company = companyOf(data);

  return (
    <>
      <PageHero
        image={about.image}
        eyebrow="About us"
        title="Built by engineers who stay on site"
        subtitle={about.intro}
        crumbs={[{ label: "About" }]}
      />

      <section className="mx-auto grid max-w-6xl gap-16 px-6 py-24 md:grid-cols-2 md:py-32">
        <div>
          <SectionHeading eyebrow="Our story" title={`${company.short_name} in brief`} />
          <p className="mt-6 whitespace-pre-line text-base leading-relaxed text-muted-foreground">
            {about.story}
          </p>
        </div>
        <div className="overflow-hidden rounded-xl shadow-[var(--shadow-lift)]">
          <img
            src={home.about_image ?? about.image}
            alt="Brillianz Engineering Works technicians working on a live site in Kenya"
            loading="lazy"
            className="size-full object-cover"
          />
        </div>
      </section>

      <section className="border-y border-border bg-[color:var(--surface)] py-16">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-10 px-6 md:grid-cols-4">
          {home.stats.map((s) => (
            <StatCounter key={s.label} value={s.value} suffix={s.suffix} label={s.label} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-24 md:py-32">
        <SectionHeading eyebrow="Our values" title="How we work" align="center" />
        <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {about.values.map((v, i) => (
            <Reveal key={v.title} delay={i * 70}>
              <div className="h-full rounded-xl border border-border bg-card p-7 shadow-[var(--shadow-card)]">
                <h3 className="font-bold">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{v.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-[color:var(--surface)] py-24">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading eyebrow="Standards" title="Compliance and capability" />
          <ul className="mt-10 grid gap-4 md:grid-cols-2">
            {about.certifications.map((c) => (
              <li key={c} className="flex items-start gap-3 rounded-lg border border-border bg-card p-5">
                <CheckCircle2
                  className="mt-0.5 size-5 shrink-0 text-[color:var(--accent-strong)]"
                  aria-hidden="true"
                />
                <span className="text-sm">{c}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand company={company} title="Let's talk about your project" />
    </>
  );
}
