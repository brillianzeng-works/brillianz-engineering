import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { PageHero } from "@/components/site/blocks";
import { adminSetupStatus, createFirstAdmin } from "@/lib/admin-setup.functions";


export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Admin Login | Brillianz Engineering Works" },
      {
        name: "description",
        content: "Secure sign-in for Brillianz Engineering Works site administrators.",
      },
      { name: "robots", content: "noindex, nofollow" },
      { property: "og:title", content: "Admin Login | Brillianz Engineering Works" },
      { property: "og:description", content: "Staff sign-in for the content management dashboard." },
    ],
  }),
  component: AdminLogin,
});

function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [signedIn, setSignedIn] = useState(false);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => setSignedIn(Boolean(data.user)));
    const { data: sub } = supabase.auth.onAuthStateChange((_e, session) =>
      setSignedIn(Boolean(session?.user)),
    );
    return () => sub.subscription.unsubscribe();
  }, []);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setMessage(null);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setBusy(false);
    if (error) setMessage(error.message);
  };

  const status = useServerFn(adminSetupStatus);
  const setupQuery = useQuery({
    queryKey: ["admin-setup-status"],
    queryFn: () => status({}),
    enabled: !signedIn,
  });

  const field =
    "mt-2 w-full rounded-md border border-input bg-background px-4 py-3 text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";


  return (
    <>
      <PageHero
        eyebrow="Staff only"
        title="Admin sign in"
        subtitle="Sign in to manage services, projects, media, testimonials and site settings."
        crumbs={[{ label: "Admin" }]}
      />
      <section className="mx-auto max-w-md px-6 py-24">
        {signedIn ? (
          <div className="rounded-xl border border-border bg-card p-8 text-center">
            <h2 className="text-lg font-bold">You're signed in</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Open the dashboard to manage website content.
            </p>
            <Link
              to="/dashboard"
              className="mt-6 inline-flex min-h-11 items-center justify-center rounded-md bg-primary px-5 text-sm font-semibold text-primary-foreground"
            >
              Go to dashboard
            </Link>
            <button
              type="button"
              onClick={() => supabase.auth.signOut()}
              className="mt-3 block w-full text-sm text-muted-foreground underline"
            >
              Sign out
            </button>
          </div>
        ) : (
          <form
            onSubmit={submit}
            className="rounded-xl border border-border bg-card p-8 shadow-[var(--shadow-card)]"
          >
            <div>
              <label htmlFor="admin-email" className="text-sm font-semibold">
                Email
              </label>
              <input
                id="admin-email"
                type="email"
                required
                autoComplete="email"
                className={field}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className="mt-6">
              <label htmlFor="admin-password" className="text-sm font-semibold">
                Password
              </label>
              <input
                id="admin-password"
                type="password"
                required
                autoComplete="current-password"
                className={field}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            {message && <p className="mt-4 text-sm text-destructive">{message}</p>}
            <button
              type="submit"
              disabled={busy}
              className="mt-8 inline-flex min-h-12 w-full items-center justify-center rounded-md bg-primary px-6 font-semibold text-primary-foreground disabled:opacity-70"
            >
              {busy ? "Signing in…" : "Sign in"}
            </button>
          </form>
        )}
      </section>
    </>
  );
}
