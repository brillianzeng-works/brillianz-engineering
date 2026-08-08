import { Link } from "@tanstack/react-router";
import { ArrowRight, MessageCircle, Phone } from "lucide-react";
import { waLink, type Company } from "@/lib/cms-types";
import { Breadcrumbs, type Crumb } from "./Breadcrumbs";

export function PageHero({
  image,
  eyebrow,
  title,
  subtitle,
  crumbs,
}: {
  image?: string | null;
  eyebrow?: string;
  title: string;
  subtitle?: string;
  crumbs: Crumb[];
}) {
  return (
    <section className="relative isolate overflow-hidden bg-[color:var(--primary-deep)]">
      {image && (
        <img
          src={image}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 size-full object-cover opacity-70"
          fetchPriority="high"
        />
      )}
      <div className="absolute inset-0 bg-[image:var(--gradient-hero)]" aria-hidden="true" />
      <div className="relative mx-auto max-w-6xl px-6 py-20 md:py-28">
        <div className="[&_a]:text-primary-foreground/70 [&_li]:text-primary-foreground/70 [&_span]:text-primary-foreground">
          <Breadcrumbs items={crumbs} />
        </div>
        {eyebrow && (
          <p className="mt-8 text-xs font-semibold uppercase tracking-[0.22em] text-accent">
            {eyebrow}
          </p>
        )}
        <h1 className="mt-3 max-w-3xl text-3xl font-black leading-[1.1] text-primary-foreground md:text-5xl">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-primary-foreground/80 md:text-lg">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  body,
  align = "left",
}: {
  eyebrow?: string;
  title: string;
  body?: string;
  align?: "left" | "center";
}) {
  return (
    <div className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      {eyebrow && (
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[color:var(--accent-strong)]">
          {eyebrow}
        </p>
      )}
      <h2 className="mt-3 text-3xl font-black leading-tight md:text-4xl">{title}</h2>
      {body && <p className="mt-4 text-base leading-relaxed text-muted-foreground">{body}</p>}
    </div>
  );
}

export function CtaBand({
  company,
  title = "Ready to get your project engineered properly?",
  body,
}: {
  company: Company;
  title?: string;
  body?: string;
}) {
  return (
    <section className="bg-[color:var(--primary-deep)] py-20 text-primary-foreground">
      <div className="mx-auto grid max-w-6xl gap-8 px-6 md:grid-cols-[minmax(0,1fr)_auto] md:items-center">
        <div>
          <h2 className="text-3xl font-black md:text-4xl">{title}</h2>
          <p className="mt-3 max-w-xl text-primary-foreground/80">
            {body ??
              `Talk to ${company.name} about your site. We cover ${company.service_area}. ${company.hours}.`}
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            to="/contact"
            className="inline-flex min-h-12 items-center gap-2 rounded-md bg-[image:var(--gradient-accent)] px-6 font-semibold text-accent-foreground transition hover:brightness-105"
          >
            Request a quote <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
          <a
            href={`tel:${company.phone.replace(/\s/g, "")}`}
            className="inline-flex min-h-12 items-center gap-2 rounded-md border border-primary-foreground/40 px-6 font-semibold text-primary-foreground transition hover:bg-primary-foreground/10"
          >
            <Phone className="size-4" aria-hidden="true" /> {company.phone}
          </a>
          <a
            href={waLink(company.whatsapp)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center gap-2 rounded-md border border-primary-foreground/40 px-6 font-semibold text-primary-foreground transition hover:bg-primary-foreground/10"
          >
            <MessageCircle className="size-4" aria-hidden="true" /> WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
