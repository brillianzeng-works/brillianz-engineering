import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { PageHero } from "@/components/site/blocks";

export const Route = createFileRoute("/dashboard")({
  ssr: false,
  head: () => ({
    meta: [
      { title: "Content Dashboard | Brillianz Engineering Works" },
      {
        name: "description",
        content: "Manage services, projects, media, testimonials and site settings.",
      },
      { name: "robots", content: "noindex, nofollow" },
      { property: "og:title", content: "Content Dashboard | Brillianz Engineering Works" },
      { property: "og:description", content: "Internal content management dashboard." },
    ],
  }),
  component: Dashboard,
});

function Dashboard() {
  const [state, setState] = useState<"loading" | "in" | "out">("loading");

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => setState(data.user ? "in" : "out"));
  }, []);

  return (
    <>
      <PageHero
        eyebrow="Admin"
        title="Content dashboard"
        subtitle="Edit the website content without touching code."
        crumbs={[{ label: "Dashboard" }]}
      />
      <section className="mx-auto max-w-4xl px-6 py-24">
        {state === "loading" && <p className="text-muted-foreground">Checking your session…</p>}
        {state === "out" && (
          <div className="rounded-xl border border-border bg-card p-8 text-center">
            <h2 className="text-lg font-bold">Please sign in</h2>
            <Link
              to="/admin"
              className="mt-6 inline-flex min-h-11 items-center rounded-md bg-primary px-5 text-sm font-semibold text-primary-foreground"
            >
              Go to admin login
            </Link>
          </div>
        )}
        {state === "in" && (
          <div className="rounded-xl border border-border bg-card p-8">
            <h2 className="text-lg font-bold">Welcome back</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Content editors for homepage, services, projects, media, testimonials, FAQs, contact
              details and SEO are being wired up next. The live site currently serves the published
              content library.
            </p>
          </div>
        )}
      </section>
    </>
  );
}
