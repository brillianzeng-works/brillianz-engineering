import { createServerFn } from "@tanstack/react-start";
import { createHash, timingSafeEqual } from "node:crypto";

/** True when the site still has no administrator, so the one-time setup panel may show. */
export const adminSetupStatus = createServerFn({ method: "GET" }).handler(async () => {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const { count } = await supabaseAdmin
    .from("user_roles")
    .select("id", { count: "exact", head: true })
    .eq("role", "admin");
  return {
    needsSetup: (count ?? 0) === 0,
    setupCodeConfigured: Boolean(process.env["ADMIN_SETUP_CODE"]),
  };
});

function codeMatches(input: string, expected: string): boolean {
  const a = createHash("sha256").update(input, "utf8").digest();
  const b = createHash("sha256").update(expected, "utf8").digest();
  return timingSafeEqual(a, b);
}

/**
 * One-time creation of the first administrator. Requires the private ADMIN_SETUP_CODE
 * and refuses to run once any administrator exists. The password is chosen by the
 * operator at setup time and is never stored in code.
 */
export const createFirstAdmin = createServerFn({ method: "POST" })
  .inputValidator((data: { email: string; password: string; setupCode: string }) => data)
  .handler(async ({ data }) => {
    const expected = process.env["ADMIN_SETUP_CODE"];
    if (!expected) return { ok: false as const, error: "Setup is not enabled." };
    if (!data.setupCode || !codeMatches(data.setupCode, expected)) {
      return { ok: false as const, error: "Invalid setup code." };
    }
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(data.email)) {
      return { ok: false as const, error: "Enter a valid email address." };
    }
    if (data.password.length < 12) {
      return { ok: false as const, error: "Use a password of at least 12 characters." };
    }

    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

    const { count } = await supabaseAdmin
      .from("user_roles")
      .select("id", { count: "exact", head: true })
      .eq("role", "admin");
    if ((count ?? 0) > 0) {
      return { ok: false as const, error: "An administrator already exists." };
    }

    const { data: created, error } = await supabaseAdmin.auth.admin.createUser({
      email: data.email.trim().toLowerCase(),
      password: data.password,
      email_confirm: true,
    });
    if (error || !created.user) {
      return { ok: false as const, error: error?.message ?? "Could not create the account." };
    }

    const { error: roleError } = await supabaseAdmin
      .from("user_roles")
      .insert({ user_id: created.user.id, role: "admin" });
    if (roleError) {
      await supabaseAdmin.auth.admin.deleteUser(created.user.id);
      return { ok: false as const, error: roleError.message };
    }

    return { ok: true as const };
  });
