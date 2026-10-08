import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { PageHero } from "@/components/site/blocks";
import { claimAdmin, importStarterContent } from "@/lib/cms-admin";
import { EnquiriesPanel, SettingsPanel, CollectionPanel } from "@/components/admin/panels";
import { useSaver } from "@/components/admin/fields";
import { MediaPanel } from "@/components/admin/media-panel";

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

const TABS = [
  "Overview",
  "Enquiries",
  "Site content",
  "Services",
  "Projects",
  "Media",
  "Testimonials",
  "FAQs",
] as const;
type Tab = (typeof TABS)[number];

function Dashboard() {
  const [state, setState] = useState<"loading" | "in" | "out">("loading");
  const [isAdmin, setIsAdmin] = useState(false);
  const [tab, setTab] = useState<Tab>("Overview");
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const importer = useSaver();

  useEffect(() => {
    void (async () => {
      const { data } = await supabase.auth.getUser();
      if (!data.user) {
        setState("out");
        return;
      }
      setState("in");
      setIsAdmin(await claimAdmin());
    })();
  }, []);

  const signOut = async () => {
    await queryClient.cancelQueries();
    queryClient.clear();
    await supabase.auth.signOut();
    navigate({ to: "/admin", replace: true });
  };

  return (
    <>
      <PageHero
        eyebrow="Admin"
        title="Content dashboard"
        subtitle="Edit every part of the website — text, media, projects, services and enquiries."
        crumbs={[{ label: "Dashboard" }]}
      />
      <section className="mx-auto max-w-6xl px-6 py-20">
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

        {state === "in" && !isAdmin && (
          <div className="rounded-xl border border-border bg-card p-8">
            <h2 className="text-lg font-bold">No administrator access</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Your account is signed in but has not been granted administrator rights. Ask an
              existing administrator to add you.
            </p>
            <button type="button" onClick={() => void signOut()} className="mt-6 text-sm underline">
              Sign out
            </button>
          </div>
        )}

        {state === "in" && isAdmin && (
          <>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <nav className="flex flex-wrap gap-2" aria-label="Dashboard sections">
                {TABS.map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setTab(t)}
                    className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                      tab === t
                        ? "bg-primary text-primary-foreground"
                        : "border border-border hover:bg-secondary"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </nav>
              <button type="button" onClick={() => void signOut()} className="text-sm underline">
                Sign out
              </button>
            </div>

            <div className="mt-12">
              {tab === "Overview" && (
                <div className="grid gap-6">
                  <div className="rounded-xl border border-border bg-card p-8">
                    <h3 className="text-lg font-bold">Import content library</h3>
                    <p className="mt-2 text-sm text-muted-foreground">
                      The website currently ships with a built-in content library. Import it once to
                      make every service, project, photo, testimonial and FAQ editable here. Tables
                      that already contain content are skipped.
                    </p>
                    <div className="mt-6 flex flex-wrap items-center gap-4">
                      <button
                        type="button"
                        disabled={importer.busy}
                        onClick={() =>
                          void importer.run(async () => {
                            const result = await importStarterContent();
                            await queryClient.invalidateQueries({ queryKey: ["site-content"] });
                            return result;
                          })
                        }
                        className="inline-flex min-h-11 items-center rounded-md bg-primary px-5 text-sm font-semibold text-primary-foreground disabled:opacity-60"
                      >
                        {importer.busy ? "Importing…" : "Import content library"}
                      </button>
                      {importer.message && (
                        <p className="text-sm text-muted-foreground">{importer.message}</p>
                      )}
                    </div>
                  </div>
                  <div className="rounded-xl border border-border bg-card p-8">
                    <h3 className="text-lg font-bold">How editing works</h3>
                    <ul className="mt-3 grid gap-2 text-sm text-muted-foreground">
                      <li>• Enquiries — quote requests from the contact form, with follow-up status.</li>
                      <li>• Site content — business details, homepage, about page and SEO defaults.</li>
                      <li>• Services, Projects, Media, Testimonials, FAQs — full add, edit and delete.</li>
                      <li>• Saved changes appear on the public website within a minute.</li>
                    </ul>
                  </div>
                </div>
              )}
              {tab === "Enquiries" && <EnquiriesPanel />}
              {tab === "Site content" && <SettingsPanel />}
              {tab === "Services" && <CollectionPanel table="services" />}
              {tab === "Projects" && <CollectionPanel table="projects" />}
              {tab === "Media" && <MediaPanel />}
              {tab === "Testimonials" && <CollectionPanel table="testimonials" />}
              {tab === "FAQs" && <CollectionPanel table="faqs" />}
            </div>
          </>
        )}
      </section>
    </>
  );
}
