import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { siteContentQuery } from "@/lib/site-query";
import { company as companyOf, fallbackContent } from "@/lib/cms-types";
import { PageHero } from "@/components/site/blocks";

export const Route = createFileRoute("/terms-of-service")({
  head: () => ({
    meta: [
      { title: "Terms of Service | Brillianz Engineering Works" },
      {
        name: "description",
        content:
          "The terms that apply to quotations, site works and warranties provided by Brillianz Engineering Works in Kenya.",
      },
      { property: "og:title", content: "Terms of Service | Brillianz Engineering Works" },
      {
        property: "og:description",
        content: "Quotation, payment, workmanship and warranty terms for our engineering works.",
      },
    ],
    links: [{ rel: "canonical", href: "/terms-of-service" }],
  }),
  component: TermsPage,
});

function TermsPage() {
  const { data } = useQuery({ ...siteContentQuery, initialData: fallbackContent });
  const company = companyOf(data);

  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Terms of service"
        subtitle="The basis on which we quote, execute and warrant our engineering works."
        crumbs={[{ label: "Terms of service" }]}
      />
      <article className="mx-auto max-w-3xl space-y-8 px-6 py-24 text-sm leading-relaxed text-muted-foreground">
        <section>
          <h2 className="text-xl font-bold text-foreground">Quotations</h2>
          <p className="mt-3">
            Quotations are based on the scope agreed at the site visit and remain valid for 30 days.
            Variations to scope, materials or site access may change the price and programme.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-bold text-foreground">Site works</h2>
          <p className="mt-3">
            The client is responsible for providing safe access, water and power on site unless the
            quotation states otherwise. All works are executed in line with applicable Kenyan
            standards and regulations.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-bold text-foreground">Payments</h2>
          <p className="mt-3">
            Unless agreed otherwise, an advance is payable to mobilise, with balances due against
            agreed milestones and on practical completion.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-bold text-foreground">Warranty</h2>
          <p className="mt-3">
            We warrant our workmanship for the period stated in your quotation. Manufacturer
            warranties apply to supplied equipment such as panels, inverters, pumps and fittings.
            The warranty excludes damage from misuse, third-party alterations or lack of maintenance.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-bold text-foreground">Website content</h2>
          <p className="mt-3">
            Photographs and text on this website are the property of {company.name} and may not be
            reproduced without written permission.
          </p>
        </section>
      </article>
    </>
  );
}
