import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { PageHero } from "@/components/site/blocks";

export const Route = createFileRoute("/reset-password")({
  ssr: false,
  head: () => ({
    meta: [
      { title: "Reset Password | Brillianz Engineering Works" },
      { name: "description", content: "Set a new administrator password." },
      { name: "robots", content: "noindex, nofollow" },
      { property: "og:title", content: "Reset Password | Brillianz Engineering Works" },
      { property: "og:description", content: "Set a new administrator password." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ResetPassword,
});

const field =
  "mt-2 block min-h-12 w-full rounded-md border border-input bg-background px-4 text-base focus:outline-none focus:ring-2 focus:ring-ring";

function ResetPassword() {
  const navigate = useNavigate();
  const [ready, setReady] = useState(false);
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((event) => {
      if (event === "PASSWORD_RECOVERY" || event === "SIGNED_IN") setReady(true);
    });
    void supabase.auth.getSession().then(({ data: s }) => {
      if (s.session) setReady(true);
    });
    return () => data.subscription.unsubscribe();
  }, []);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);
    if (password.length < 12) return setMessage("Use at least 12 characters.");
    if (password !== confirm) return setMessage("Passwords do not match.");
    setBusy(true);
    const { error } = await supabase.auth.updateUser({ password });
    setBusy(false);
    if (error) return setMessage(error.message);
    setDone(true);
    setTimeout(() => navigate({ to: "/dashboard" }), 1500);
  };

  return (
    <>
      <PageHero eyebrow="Admin" title="Reset password" crumbs={[{ label: "Reset password" }]} />
      <section className="mx-auto max-w-md px-6 py-20">
        {done ? (
          <p className="rounded-xl border border-border bg-card p-8">
            Password updated. Taking you to the dashboard…
          </p>
        ) : !ready ? (
          <p className="rounded-xl border border-border bg-card p-8 text-muted-foreground">
            Open this page using the reset link from your email. If the link expired, request a
            new one from the admin login page.
          </p>
        ) : (
          <form onSubmit={submit} className="rounded-xl border border-border bg-card p-8">
            <label htmlFor="np" className="text-sm font-semibold">New password</label>
            <input id="np" type="password" autoComplete="new-password" required className={field}
              value={password} onChange={(e) => setPassword(e.target.value)} />
            <label htmlFor="cp" className="mt-6 block text-sm font-semibold">Confirm password</label>
            <input id="cp" type="password" autoComplete="new-password" required className={field}
              value={confirm} onChange={(e) => setConfirm(e.target.value)} />
            {message && <p className="mt-4 text-sm text-destructive">{message}</p>}
            <button type="submit" disabled={busy}
              className="mt-8 inline-flex min-h-12 w-full items-center justify-center rounded-md bg-primary px-6 font-semibold text-primary-foreground disabled:opacity-70">
              {busy ? "Saving…" : "Set new password"}
            </button>
          </form>
        )}
      </section>
    </>
  );
}
