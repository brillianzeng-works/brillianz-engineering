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
            <button
              type="button"
              className="mt-4 w-full text-center text-sm text-primary underline"
              onClick={async () => {
                if (!email) {
                  setMessage("Enter your email above first, then click Forgot password.");
                  return;
                }
                setBusy(true);
                const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), {
                  redirectTo: `${window.location.origin}/reset-password`,
                });
                setBusy(false);
                setMessage(
                  error
                    ? `Could not send the reset email: ${error.message}. Please wait a few minutes and try again.`
                    : "If that email belongs to an administrator account, a one-time reset link has been sent. It expires in 1 hour — check your inbox and spam folder.",
                );
              }}
            >
              Forgot password?
            </button>
          </form>
        )}
        {!signedIn && setupQuery.data?.needsSetup && (
          <FirstAdminSetup
            enabled={setupQuery.data.setupCodeConfigured}
            fieldClass={field}
            onDone={() => setupQuery.refetch()}
          />
        )}
      </section>
    </>
  );
}

function FirstAdminSetup({
  enabled,
  fieldClass,
  onDone,
}: {
  enabled: boolean;
  fieldClass: string;
  onDone: () => void;
}) {
  const create = useServerFn(createFirstAdmin);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [setupCode, setSetupCode] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  if (done) {
    return (
      <div className="mt-10 rounded-xl border border-border bg-card p-8">
        <h2 className="text-lg font-bold">Administrator account created</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Sign in above with the email and password you just chose.
        </p>
      </div>
    );
  }

  return (
    <div className="mt-10 rounded-xl border border-border bg-card p-8">
      <h2 className="text-lg font-bold">First-time setup</h2>
      <p className="mt-2 text-sm text-muted-foreground">
        No administrator exists yet. Create the first administrator account using your private setup
        code. This panel disappears permanently once an administrator exists.
      </p>
      {!enabled ? (
        <p className="mt-4 text-sm text-destructive">
          Setup is disabled until the private setup code is configured for this site.
        </p>
      ) : (
        <form
          className="mt-6"
          onSubmit={async (e) => {
            e.preventDefault();
            setBusy(true);
            setError(null);
            const result = await create({ data: { email, password, setupCode } });
            setBusy(false);
            if (result.ok) {
              setDone(true);
              onDone();
            } else {
              setError(result.error);
            }
          }}
        >
          <label htmlFor="setup-email" className="text-sm font-semibold">
            Administrator email
          </label>
          <input
            id="setup-email"
            type="email"
            required
            autoComplete="email"
            className={fieldClass}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <label htmlFor="setup-password" className="mt-6 block text-sm font-semibold">
            Choose a password (minimum 12 characters)
          </label>
          <input
            id="setup-password"
            type="password"
            required
            minLength={12}
            autoComplete="new-password"
            className={fieldClass}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <label htmlFor="setup-code" className="mt-6 block text-sm font-semibold">
            Setup code
          </label>
          <input
            id="setup-code"
            type="password"
            required
            className={fieldClass}
            value={setupCode}
            onChange={(e) => setSetupCode(e.target.value)}
          />
          {error && <p className="mt-4 text-sm text-destructive">{error}</p>}
          <button
            type="submit"
            disabled={busy}
            className="mt-8 inline-flex min-h-12 w-full items-center justify-center rounded-md bg-primary px-6 font-semibold text-primary-foreground disabled:opacity-70"
          >
            {busy ? "Creating…" : "Create administrator"}
          </button>
        </form>
      )}
    </div>
  );
}

