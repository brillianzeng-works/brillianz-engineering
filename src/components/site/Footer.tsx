import { Link } from "@tanstack/react-router";
import { Mail, MapPin, Phone, Clock } from "lucide-react";
import type { Company, Service } from "@/lib/cms-types";

export function Footer({ company, services }: { company: Company; services: Service[] }) {
  return (
    <footer className="bg-[color:var(--sidebar)] text-[color:var(--sidebar-foreground)]">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="text-base font-black uppercase tracking-wide">{company.name}</p>
          <p className="mt-3 text-sm text-[color:var(--sidebar-foreground)]/70">{company.tagline}</p>
          <p className="mt-4 text-sm text-[color:var(--sidebar-foreground)]/70">
            Engineering, solar, electrical, plumbing and finishing contractor serving{" "}
            {company.service_area}.
          </p>
        </div>

        <nav aria-label="Footer services">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">
            Services
          </p>
          <ul className="mt-4 grid gap-2 text-sm">
            {services.map((s) => (
              <li key={s.slug}>
                <Link
                  to="/services/$slug"
                  params={{ slug: s.slug }}
                  className="text-[color:var(--sidebar-foreground)]/75 hover:text-accent"
                >
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Footer pages">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">
            Company
          </p>
          <ul className="mt-4 grid gap-2 text-sm">
            {[
              { to: "/about", label: "About us" },
              { to: "/projects", label: "Projects" },
              { to: "/gallery", label: "Gallery" },
              { to: "/contact", label: "Contact" },
              { to: "/privacy-policy", label: "Privacy policy" },
              { to: "/terms-of-service", label: "Terms of service" },
            ].map((l) => (
              <li key={l.to}>
                <Link
                  to={l.to}
                  className="text-[color:var(--sidebar-foreground)]/75 hover:text-accent"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">
            Get in touch
          </p>
          <ul className="mt-4 grid gap-3 text-sm">
            <li className="flex items-start gap-3">
              <Phone className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
              <a href={`tel:${company.phone.replace(/\s/g, "")}`} className="hover:text-accent">
                {company.phone}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <Mail className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
              <a href={`mailto:${company.email}`} className="hover:text-accent">
                {company.email}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
              <span className="text-[color:var(--sidebar-foreground)]/75">{company.address}</span>
            </li>
            <li className="flex items-start gap-3">
              <Clock className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
              <span className="text-[color:var(--sidebar-foreground)]/75">{company.hours}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-[color:var(--sidebar-border)]">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-6 py-6 text-xs text-[color:var(--sidebar-foreground)]/60">
          <p>
            © {new Date().getFullYear()} {company.name}. All rights reserved.
          </p>
          <Link to="/admin" className="hover:text-accent">
            Admin login
          </Link>
        </div>
      </div>
    </footer>
  );
}
