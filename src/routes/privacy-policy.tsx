import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { siteContentQuery } from "@/lib/site-query";
import { company as companyOf, fallbackContent } from "@/lib/cms-types";
import { PageHero } from "@/components/site/blocks";

export const Route = createFileRoute("/privacy-policy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy | Brillianz Engineering Works" },
      {
        name: "description",
        content:
          "How Brillianz Engineering Works collects, uses and protects the personal information you share through our website and quotation forms.",
      },
      { property: "og:title", content: "Privacy Policy | Brillianz Engineering Works" },
      {
        property: "og:description",
        content: "Our approach to handling client data and website enquiries.",
      },
    ],
    links: [{ rel: "canonical", href: "/privacy-policy" }],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  const { data } = useQuery({ ...siteContentQuery, initialData: fallbackContent });
  const company = companyOf(data);

  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy policy"
        subtitle="What we collect when you contact us, and how we look after it."
        crumbs={[{ label: "Privacy policy" }]}
      />
      <article className="mx-auto max-w-3xl space-y-8 px-6 py-24 text-sm leading-relaxed text-muted-foreground">
        <section>
          <h2 className="text-xl font-bold text-foreground">Information we collect</h2>
          <p className="mt-3">
            When you submit a quotation request we collect the name, phone number, email address,
            service of interest and project details you provide. We do not collect payment details
            through this website.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-bold text-foreground">How we use it</h2>
          <p className="mt-3">
            We use your information solely to respond to your enquiry, arrange a site visit, prepare
            a quotation and keep records of the work we carry out for you.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-bold text-foreground">Sharing</h2>
          <p className="mt-3">
            We do not sell or rent your information. We share it only with team members and
            sub-contractors directly involved in delivering your project, or where required by
            Kenyan law.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-bold text-foreground">Retention and your rights</h2>
          <p className="mt-3">
            We keep enquiry records only as long as needed for project and warranty purposes. You may
            ask us to correct or delete your details at any time by emailing {company.email}.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-bold text-foreground">Contact</h2>
          <p className="mt-3">
            {company.name}, {company.address}. Phone {company.phone}, email {company.email}.
          </p>
        </section>
      </article>
    </>
  );
}
