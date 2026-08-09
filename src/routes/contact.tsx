import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { z } from "zod";
import { Clock, Mail, MapPin, MessageCircle, Phone, CheckCircle2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { siteContentQuery } from "@/lib/site-query";
import { company as companyOf, fallbackContent, homeContent, waLink } from "@/lib/cms-types";
import { PageHero, SectionHeading } from "@/components/site/blocks";

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(120),
  email: z.string().trim().email("Enter a valid email").max(255).or(z.literal("")),
  phone: z.string().trim().max(40),
  service: z.string().trim().max(120),
  message: z.string().trim().min(10, "Tell us a little about the work").max(4000),
});

export const Route = createFileRoute("/contact")({
  loader: ({ context }) => context.queryClient.ensureQueryData(siteContentQuery),
  head: () => ({
    meta: [
      { title: "Contact Brillianz Engineering Works | Request a Quote in Kenya" },
      {
        name: "description",
        content:
          "Call, WhatsApp or email Brillianz Engineering Works for water tower, solar, plumbing, electrical and tiling quotations anywhere in Kenya.",
      },
      { property: "og:title", content: "Contact Brillianz Engineering Works" },
      {
        property: "og:description",
        content: "Request a site visit and quotation from our engineering team in Kenya.",
      },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

function ContactPage() {
  const { data } = useQuery({ ...siteContentQuery, initialData: fallbackContent });
  const company = companyOf(data);
  const home = homeContent(data);

  const [form, setForm] = useState({ name: "", email: "", phone: "", service: "", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = schema.safeParse(form);
    if (!parsed.success) {
      const next: Record<string, string> = {};
      for (const issue of parsed.error.issues) next[String(issue.path[0])] = issue.message;
      setErrors(next);
      return;
    }
    setErrors({});
    setStatus("sending");
    const { error } = await supabase.from("leads").insert({
      name: parsed.data.name,
      email: parsed.data.email || null,
      phone: parsed.data.phone || null,
      service: parsed.data.service || null,
      message: parsed.data.message,
    });
    setStatus(error ? "error" : "sent");
  };

  const field =
    "mt-2 w-full rounded-md border border-input bg-background px-4 py-3 text-sm placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

  return (
    <>
      <PageHero
        image={home.hero_image}
        eyebrow="Contact"
        title="Request a quote or site visit"
        subtitle={`Talk to ${company.name}. We cover ${company.service_area}.`}
        crumbs={[{ label: "Contact" }]}
      />

      <section className="mx-auto grid max-w-6xl gap-16 px-6 py-24 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] md:py-32">
        <div>
          <SectionHeading eyebrow="Quote request" title="Tell us about the work" />
          {status === "sent" ? (
            <div className="mt-10 rounded-xl border border-border bg-card p-8 text-center shadow-[var(--shadow-card)]">
              <CheckCircle2
                className="mx-auto size-10 text-[color:var(--accent-strong)]"
                aria-hidden="true"
              />
              <h3 className="mt-4 text-xl font-bold">Request received</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Thank you — our team will get back to you within one working day. For urgent work,
                call {company.phone}.
              </p>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="mt-10 grid gap-6" noValidate>
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="text-sm font-semibold">
                    Full name *
                  </label>
                  <input
                    id="name"
                    className={field}
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    required
                    aria-invalid={Boolean(errors["name"])}
                  />
                  {errors["name"] && (
                    <p className="mt-1 text-xs text-destructive">{errors["name"]}</p>
                  )}
                </div>
                <div>
                  <label htmlFor="phone" className="text-sm font-semibold">
                    Phone
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    className={field}
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  />
                </div>
                <div>
                  <label htmlFor="email" className="text-sm font-semibold">
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    className={field}
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    aria-invalid={Boolean(errors["email"])}
                  />
                  {errors["email"] && (
                    <p className="mt-1 text-xs text-destructive">{errors["email"]}</p>
                  )}
                </div>
                <div>
                  <label htmlFor="service" className="text-sm font-semibold">
                    Service needed
                  </label>
                  <select
                    id="service"
                    className={field}
                    value={form.service}
                    onChange={(e) => setForm({ ...form, service: e.target.value })}
                  >
                    <option value="">Select a service</option>
                    {data.services.map((s) => (
                      <option key={s.slug} value={s.title}>
                        {s.title}
                      </option>
                    ))}
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>
              <div>
                <label htmlFor="message" className="text-sm font-semibold">
                  Project details *
                </label>
                <textarea
                  id="message"
                  rows={6}
                  className={field}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  required
                  aria-invalid={Boolean(errors["message"])}
                />
                {errors["message"] && (
                  <p className="mt-1 text-xs text-destructive">{errors["message"]}</p>
                )}
              </div>
              {status === "error" && (
                <p className="text-sm text-destructive">
                  We couldn't send that. Please call or WhatsApp us instead.
                </p>
              )}
              <button
                type="submit"
                disabled={status === "sending"}
                className="inline-flex min-h-12 w-full items-center justify-center rounded-md bg-[image:var(--gradient-accent)] px-6 font-semibold text-accent-foreground transition hover:brightness-105 disabled:opacity-70 sm:w-auto"
              >
                {status === "sending" ? "Sending…" : "Send request"}
              </button>
            </form>
          )}
        </div>

        <aside className="grid h-fit gap-4">
          <a
            href={`tel:${company.phone.replace(/\s/g, "")}`}
            className="flex items-start gap-4 rounded-xl border border-border bg-card p-6 transition hover:bg-secondary"
          >
            <Phone className="mt-0.5 size-5 text-primary" aria-hidden="true" />
            <span>
              <span className="block text-sm font-semibold">Call us</span>
              <span className="block text-sm text-muted-foreground">{company.phone}</span>
            </span>
          </a>
          <a
            href={waLink(company.whatsapp)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-start gap-4 rounded-xl border border-border bg-card p-6 transition hover:bg-secondary"
          >
            <MessageCircle className="mt-0.5 size-5 text-primary" aria-hidden="true" />
            <span>
              <span className="block text-sm font-semibold">WhatsApp</span>
              <span className="block text-sm text-muted-foreground">Chat with our team</span>
            </span>
          </a>
          <a
            href={`mailto:${company.email}`}
            className="flex items-start gap-4 rounded-xl border border-border bg-card p-6 transition hover:bg-secondary"
          >
            <Mail className="mt-0.5 size-5 text-primary" aria-hidden="true" />
            <span>
              <span className="block text-sm font-semibold">Email</span>
              <span className="block text-sm text-muted-foreground">{company.email}</span>
            </span>
          </a>
          <div className="flex items-start gap-4 rounded-xl border border-border bg-card p-6">
            <MapPin className="mt-0.5 size-5 text-primary" aria-hidden="true" />
            <span>
              <span className="block text-sm font-semibold">Office</span>
              <span className="block text-sm text-muted-foreground">{company.address}</span>
            </span>
          </div>
          <div className="flex items-start gap-4 rounded-xl border border-border bg-card p-6">
            <Clock className="mt-0.5 size-5 text-primary" aria-hidden="true" />
            <span>
              <span className="block text-sm font-semibold">Business hours</span>
              <span className="block text-sm text-muted-foreground">{company.hours}</span>
            </span>
          </div>
          <div className="overflow-hidden rounded-xl border border-border">
            <iframe
              title="Brillianz Engineering Works location map — Eldoret, Kenya"
              src="https://www.openstreetmap.org/export/embed.html?bbox=35.20%2C0.46%2C35.36%2C0.58&layer=mapnik&marker=0.5143%2C35.2698"
              loading="lazy"
              className="h-64 w-full border-0"
            />
          </div>
        </aside>
      </section>
    </>
  );
}
