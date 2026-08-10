// Admin-side CMS helpers. All writes go through the browser Supabase client,
// so the database row-level security policies (admin role only) stay in force.
import { supabase } from "@/integrations/supabase/client";
import { seedSettings, seedServices, seedProjects, seedTestimonials, seedFaqs } from "@/data/content";
import { seedMedia } from "@/data/media";

// The generated types lag behind CMS-shaped JSON columns, so use a loose client here.
// RLS still restricts every statement below to signed-in administrators.
type LooseClient = {
  from: (table: string) => any;
  rpc: (fn: string, args?: Record<string, unknown>) => Promise<{ data: unknown; error: unknown }>;
};
const db = supabase as unknown as LooseClient;

export type Row = Record<string, unknown>;

export const CMS_TABLES = [
  "services",
  "projects",
  "media",
  "testimonials",
  "faqs",
  "leads",
] as const;

export type CmsTable = (typeof CMS_TABLES)[number];

/** Checks whether the signed-in user actually holds the admin role (no self-granting). */
export async function claimAdmin(): Promise<boolean> {
  const { data: userData } = await supabase.auth.getUser();
  const userId = userData.user?.id;
  if (!userId) return false;
  const { data, error } = await db.rpc("has_role", { _user_id: userId, _role: "admin" });
  if (error) return false;
  return Boolean(data);
}


export async function listRows(table: CmsTable, orderBy = "sort"): Promise<Row[]> {
  const { data, error } = await db.from(table).select("*").order(orderBy, { ascending: true });
  if (error) throw new Error((error as { message: string }).message);
  return (data ?? []) as Row[];
}

export async function listLeads(): Promise<Row[]> {
  const { data, error } = await db
    .from("leads")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) throw new Error((error as { message: string }).message);
  return (data ?? []) as Row[];
}

export async function saveRow(table: CmsTable, row: Row): Promise<void> {
  const payload = { ...row };
  const id = payload["id"];
  delete payload["created_at"];
  delete payload["updated_at"];
  if (id) {
    delete payload["id"];
    const { error } = await db.from(table).update(payload).eq("id", id);
    if (error) throw new Error((error as { message: string }).message);
    return;
  }
  delete payload["id"];
  const { error } = await db.from(table).insert(payload);
  if (error) throw new Error((error as { message: string }).message);
}

export async function deleteRow(table: CmsTable, id: string): Promise<void> {
  const { error } = await db.from(table).delete().eq("id", id);
  if (error) throw new Error((error as { message: string }).message);
}

export async function listSettings(): Promise<Record<string, Record<string, unknown>>> {
  const { data, error } = await db.from("site_settings").select("key,value");
  if (error) throw new Error((error as { message: string }).message);
  return Object.fromEntries(
    ((data ?? []) as { key: string; value: Record<string, unknown> }[]).map((r) => [
      r.key,
      r.value ?? {},
    ]),
  );
}

export async function saveSetting(key: string, value: Record<string, unknown>): Promise<void> {
  const { error } = await db.from("site_settings").upsert({ key, value }, { onConflict: "key" });
  if (error) throw new Error((error as { message: string }).message);
}

/** One-time import of the built-in content library into the database so it becomes editable. */
export async function importStarterContent(): Promise<string> {
  const done: string[] = [];

  const settings = await listSettings();
  const missingSettings = seedSettings.filter((s) => !settings[s.key]);
  if (missingSettings.length) {
    const { error } = await db.from("site_settings").upsert(
      missingSettings.map((s) => ({ key: s.key, value: s.value })),
      { onConflict: "key" },
    );
    if (error) throw new Error((error as { message: string }).message);
    done.push(`${missingSettings.length} settings groups`);
  }

  const bulk: { table: CmsTable; rows: Row[]; label: string }[] = [
    { table: "services", rows: seedServices as unknown as Row[], label: "services" },
    { table: "projects", rows: seedProjects as unknown as Row[], label: "projects" },
    { table: "media", rows: seedMedia as unknown as Row[], label: "media items" },
    { table: "testimonials", rows: seedTestimonials as unknown as Row[], label: "testimonials" },
    { table: "faqs", rows: seedFaqs as unknown as Row[], label: "FAQs" },
  ];

  for (const group of bulk) {
    const { count, error: countError } = await db
      .from(group.table)
      .select("id", { count: "exact", head: true });
    if (countError) throw new Error((countError as { message: string }).message);
    if ((count ?? 0) > 0) continue;
    const { error } = await db.from(group.table).insert(group.rows);
    if (error) throw new Error((error as { message: string }).message);
    done.push(`${group.rows.length} ${group.label}`);
  }

  return done.length ? `Imported ${done.join(", ")}.` : "Everything is already in the database.";
}
