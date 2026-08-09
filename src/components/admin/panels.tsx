import { useEffect, useState } from "react";
import {
  listLeads,
  listRows,
  listSettings,
  saveRow,
  deleteRow,
  saveSetting,
  type CmsTable,
  type Row,
} from "@/lib/cms-admin";
import {
  AreaField,
  Field,
  LinesField,
  PairRepeater,
  SaveBar,
  StatRepeater,
  useSaver,
  type Pair,
  type Stat,
} from "./fields";

const LEAD_STATUSES = ["new", "contacted", "quoted", "won", "closed"];

export function EnquiriesPanel() {
  const [rows, setRows] = useState<Row[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  const reload = () =>
    listLeads()
      .then(setRows)
      .catch((e: unknown) => setError(e instanceof Error ? e.message : "Could not load enquiries."));

  useEffect(() => {
    void reload();
  }, []);

  const update = async (id: string, patch: Row) => {
    await saveRow("leads", { id, ...patch });
    void reload();
  };

  if (error) return <p className="text-sm text-destructive">{error}</p>;
  if (!rows) return <p className="text-sm text-muted-foreground">Loading enquiries…</p>;
  if (!rows.length)
    return <p className="text-sm text-muted-foreground">No enquiries yet. New quote requests appear here.</p>;

  return (
    <div className="grid gap-4">
      {rows.map((lead) => (
        <article key={String(lead["id"])} className="rounded-xl border border-border bg-card p-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <h3 className="font-bold">{String(lead["name"])}</h3>
              <p className="text-xs text-muted-foreground">
                {new Date(String(lead["created_at"])).toLocaleString()} ·{" "}
                {String(lead["service"] ?? "General enquiry")}
              </p>
            </div>
            <select
              className="rounded-md border border-input bg-background px-3 py-2 text-xs font-semibold"
              value={String(lead["status"] ?? "new")}
              onChange={(e) => void update(String(lead["id"]), { status: e.target.value })}
            >
              {LEAD_STATUSES.map((s) => (
                <option key={s} value={s}>
                  {s[0]!.toUpperCase() + s.slice(1)}
                </option>
              ))}
            </select>
          </div>
          <p className="mt-4 whitespace-pre-wrap text-sm">{String(lead["message"])}</p>
          <div className="mt-4 flex flex-wrap gap-4 text-sm">
            {lead["phone"] ? (
              <a className="font-semibold text-primary underline" href={`tel:${String(lead["phone"])}`}>
                {String(lead["phone"])}
              </a>
            ) : null}
            {lead["email"] ? (
              <a className="font-semibold text-primary underline" href={`mailto:${String(lead["email"])}`}>
                {String(lead["email"])}
              </a>
            ) : null}
          </div>
          <textarea
            rows={2}
            placeholder="Internal notes…"
            className="mt-4 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
            defaultValue={String(lead["notes"] ?? "")}
            onBlur={(e) => void update(String(lead["id"]), { notes: e.target.value })}
          />
          <button
            type="button"
            onClick={async () => {
              if (!confirm("Delete this enquiry permanently?")) return;
              await deleteRow("leads", String(lead["id"]));
              void reload();
            }}
            className="mt-3 text-xs font-semibold text-destructive underline"
          >
            Delete enquiry
          </button>
        </article>
      ))}
    </div>
  );
}

type Group = Record<string, unknown>;

export function SettingsPanel() {
  const [settings, setSettings] = useState<Record<string, Group> | null>(null);
  const { busy, message, run } = useSaver();

  useEffect(() => {
    void listSettings().then(setSettings);
  }, []);

  if (!settings) return <p className="text-sm text-muted-foreground">Loading settings…</p>;

  const company = (settings["company"] ?? {}) as Group;
  const home = (settings["home"] ?? {}) as Group;
  const about = (settings["about"] ?? {}) as Group;
  const seo = (settings["seo"] ?? {}) as Group;

  const patch = (key: string, group: Group) => setSettings({ ...settings, [key]: group });
  const str = (g: Group, k: string) => String(g[k] ?? "");

  return (
    <div className="grid gap-12">
      <section>
        <h3 className="text-lg font-bold">Business details</h3>
        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          <Field label="Business name" value={str(company, "name")} onChange={(v) => patch("company", { ...company, name: v })} />
          <Field label="Short name" value={str(company, "short_name")} onChange={(v) => patch("company", { ...company, short_name: v })} />
          <Field label="Tagline" value={str(company, "tagline")} onChange={(v) => patch("company", { ...company, tagline: v })} />
          <Field label="Phone" value={str(company, "phone")} onChange={(v) => patch("company", { ...company, phone: v })} />
          <Field label="WhatsApp number" value={str(company, "whatsapp")} onChange={(v) => patch("company", { ...company, whatsapp: v })} />
          <Field label="Email" value={str(company, "email")} onChange={(v) => patch("company", { ...company, email: v })} />
          <Field label="Address" value={str(company, "address")} onChange={(v) => patch("company", { ...company, address: v })} />
          <Field label="Business hours" value={str(company, "hours")} onChange={(v) => patch("company", { ...company, hours: v })} />
          <Field label="Service area" value={str(company, "service_area")} onChange={(v) => patch("company", { ...company, service_area: v })} />
        </div>
      </section>

      <section>
        <h3 className="text-lg font-bold">Homepage</h3>
        <div className="mt-5 grid gap-5">
          <Field label="Eyebrow text" value={str(home, "eyebrow")} onChange={(v) => patch("home", { ...home, eyebrow: v })} />
          <AreaField label="Headline" rows={2} value={str(home, "headline")} onChange={(v) => patch("home", { ...home, headline: v })} />
          <AreaField label="Sub-headline" rows={3} value={str(home, "subheadline")} onChange={(v) => patch("home", { ...home, subheadline: v })} />
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Primary button" value={str(home, "primary_cta")} onChange={(v) => patch("home", { ...home, primary_cta: v })} />
            <Field label="Secondary button" value={str(home, "secondary_cta")} onChange={(v) => patch("home", { ...home, secondary_cta: v })} />
          </div>
          <Field label="Hero banner image URL" value={str(home, "hero_image")} onChange={(v) => patch("home", { ...home, hero_image: v })} hint="Copy a URL from the Media tab." />
          <StatRepeater
            value={(home["stats"] as Stat[] | undefined) ?? []}
            onChange={(v) => patch("home", { ...home, stats: v })}
          />
          <PairRepeater
            label="Why choose us"
            value={(home["why"] as Pair[] | undefined) ?? []}
            onChange={(v) => patch("home", { ...home, why: v })}
          />
        </div>
      </section>

      <section>
        <h3 className="text-lg font-bold">About page</h3>
        <div className="mt-5 grid gap-5">
          <AreaField label="Introduction" rows={3} value={str(about, "intro")} onChange={(v) => patch("about", { ...about, intro: v })} />
          <AreaField label="Our story" rows={5} value={str(about, "story")} onChange={(v) => patch("about", { ...about, story: v })} />
          <Field label="About image URL" value={str(about, "image")} onChange={(v) => patch("about", { ...about, image: v })} />
          <PairRepeater
            label="Values"
            value={(about["values"] as Pair[] | undefined) ?? []}
            onChange={(v) => patch("about", { ...about, values: v })}
          />
          <LinesField
            label="Certifications"
            value={(about["certifications"] as string[] | undefined) ?? []}
            onChange={(v) => patch("about", { ...about, certifications: v })}
          />
        </div>
      </section>

      <section>
        <h3 className="text-lg font-bold">SEO defaults</h3>
        <div className="mt-5 grid gap-5">
          <Field label="Site title" value={str(seo, "site_title")} onChange={(v) => patch("seo", { ...seo, site_title: v })} />
          <AreaField label="Site description" rows={3} value={str(seo, "site_description")} onChange={(v) => patch("seo", { ...seo, site_description: v })} />
          <AreaField label="Keywords" rows={2} value={str(seo, "keywords")} onChange={(v) => patch("seo", { ...seo, keywords: v })} />
        </div>
      </section>

      <SaveBar
        busy={busy}
        message={message}
        onSave={() =>
          void run(async () => {
            for (const key of ["company", "home", "about", "seo"]) {
              await saveSetting(key, (settings[key] ?? {}) as Group);
            }
            return "Site settings saved.";
          })
        }
      />
    </div>
  );
}

type FieldSpec =
  | { kind: "text" | "area" | "number" | "bool"; name: string; label: string; hint?: string }
  | { kind: "lines"; name: string; label: string }
  | { kind: "pairs"; name: string; label: string };

const SPECS: Record<Exclude<CmsTable, "leads">, { title: string; fields: FieldSpec[] }> = {
  services: {
    title: "Services",
    fields: [
      { kind: "text", name: "title", label: "Title" },
      { kind: "text", name: "slug", label: "URL slug" },
      { kind: "text", name: "tagline", label: "Tagline" },
      { kind: "area", name: "summary", label: "Summary" },
      { kind: "area", name: "description", label: "Full description" },
      { kind: "lines", name: "features", label: "Scope of work" },
      { kind: "pairs", name: "process", label: "Workflow steps" },
      { kind: "text", name: "banner_url", label: "Banner image URL" },
      { kind: "text", name: "media_category", label: "Gallery category" },
      { kind: "text", name: "seo_title", label: "SEO title" },
      { kind: "area", name: "seo_description", label: "SEO description" },
      { kind: "number", name: "sort", label: "Order" },
      { kind: "bool", name: "published", label: "Published" },
    ],
  },
  projects: {
    title: "Projects",
    fields: [
      { kind: "text", name: "title", label: "Title" },
      { kind: "text", name: "slug", label: "URL slug" },
      { kind: "text", name: "category", label: "Category", hint: "water-towers, solar, plumbing, electrical, tiles, general" },
      { kind: "text", name: "client", label: "Client" },
      { kind: "text", name: "location", label: "Location" },
      { kind: "text", name: "year", label: "Year" },
      { kind: "area", name: "summary", label: "Summary" },
      { kind: "area", name: "description", label: "Case study" },
      { kind: "lines", name: "scope", label: "Scope delivered" },
      { kind: "text", name: "cover_url", label: "Cover image URL" },
      { kind: "lines", name: "gallery", label: "Gallery image URLs" },
      { kind: "text", name: "video_url", label: "Video URL" },
      { kind: "text", name: "video_poster_url", label: "Video poster URL" },
      { kind: "bool", name: "featured", label: "Featured on homepage" },
      { kind: "number", name: "sort", label: "Order" },
      { kind: "bool", name: "published", label: "Published" },
    ],
  },
  media: {
    title: "Gallery media",
    fields: [
      { kind: "text", name: "url", label: "File URL" },
      { kind: "text", name: "kind", label: "Type", hint: "image or video" },
      { kind: "text", name: "category", label: "Category" },
      { kind: "text", name: "title", label: "Title" },
      { kind: "text", name: "alt", label: "Alt text" },
      { kind: "text", name: "poster_url", label: "Video poster URL" },
      { kind: "bool", name: "landscape", label: "Landscape" },
      { kind: "number", name: "sort", label: "Order" },
      { kind: "bool", name: "published", label: "Published" },
    ],
  },
  testimonials: {
    title: "Testimonials",
    fields: [
      { kind: "text", name: "name", label: "Client name" },
      { kind: "text", name: "role", label: "Role / project" },
      { kind: "area", name: "quote", label: "Quote" },
      { kind: "number", name: "rating", label: "Rating (1-5)" },
      { kind: "number", name: "sort", label: "Order" },
      { kind: "bool", name: "published", label: "Published" },
    ],
  },
  faqs: {
    title: "FAQs",
    fields: [
      { kind: "text", name: "question", label: "Question" },
      { kind: "area", name: "answer", label: "Answer" },
      { kind: "number", name: "sort", label: "Order" },
      { kind: "bool", name: "published", label: "Published" },
    ],
  },
};

export function CollectionPanel({ table }: { table: Exclude<CmsTable, "leads"> }) {
  const spec = SPECS[table];
  const [rows, setRows] = useState<Row[] | null>(null);
  const [openId, setOpenId] = useState<string | null>(null);
  const [draft, setDraft] = useState<Row | null>(null);
  const { busy, message, run, setMessage } = useSaver();

  const reload = () =>
    listRows(table)
      .then((r) => setRows(r))
      .catch((e: unknown) => setMessage(e instanceof Error ? e.message : "Could not load content."));

  useEffect(() => {
    setRows(null);
    setOpenId(null);
    setDraft(null);
    void reload();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [table]);

  const label = (row: Row) =>
    String(row["title"] ?? row["name"] ?? row["question"] ?? row["url"] ?? "Untitled");

  if (!rows)
    return (
      <div>
        <p className="text-sm text-muted-foreground">Loading {spec.title.toLowerCase()}…</p>
        {message && <p className="mt-2 text-sm text-destructive">{message}</p>}
      </div>
    );

  const editing = draft !== null;

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h3 className="text-lg font-bold">{spec.title}</h3>
        <button
          type="button"
          onClick={() => {
            setOpenId(null);
            setDraft({ published: true, sort: rows.length + 1 });
          }}
          className="rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground"
        >
          Add new
        </button>
      </div>

      {!rows.length && !editing && (
        <p className="mt-6 text-sm text-muted-foreground">
          Nothing here yet — use “Import content library” on the Overview tab, or add an item.
        </p>
      )}

      {editing ? (
        <div className="mt-6 rounded-xl border border-border bg-card p-6">
          <div className="grid gap-5">
            {spec.fields.map((f) => {
              const value = draft![f.name];
              if (f.kind === "lines")
                return (
                  <LinesField
                    key={f.name}
                    label={f.label}
                    value={Array.isArray(value) ? (value as string[]) : []}
                    onChange={(v) => setDraft({ ...draft!, [f.name]: v })}
                  />
                );
              if (f.kind === "pairs")
                return (
                  <PairRepeater
                    key={f.name}
                    label={f.label}
                    value={Array.isArray(value) ? (value as Pair[]) : []}
                    onChange={(v) => setDraft({ ...draft!, [f.name]: v })}
                  />
                );
              if (f.kind === "bool")
                return (
                  <label key={f.name} className="flex items-center gap-3 text-sm font-semibold">
                    <input
                      type="checkbox"
                      className="size-4"
                      checked={Boolean(value)}
                      onChange={(e) => setDraft({ ...draft!, [f.name]: e.target.checked })}
                    />
                    {f.label}
                  </label>
                );
              if (f.kind === "area")
                return (
                  <AreaField
                    key={f.name}
                    label={f.label}
                    rows={4}
                    value={String(value ?? "")}
                    onChange={(v) => setDraft({ ...draft!, [f.name]: v })}
                  />
                );
              return (
                <Field
                  key={f.name}
                  label={f.label}
                  {...(f.kind === "number" ? { type: "number" } : {})}
                  {...(f.hint ? { hint: f.hint } : {})}
                  value={String(value ?? "")}
                  onChange={(v) =>
                    setDraft({ ...draft!, [f.name]: f.kind === "number" ? Number(v) || 0 : v })
                  }
                />
              );
            })}
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              disabled={busy}
              onClick={() =>
                void run(async () => {
                  await saveRow(table, draft!);
                  setDraft(null);
                  setOpenId(null);
                  await reload();
                  return "Saved and live on the website.";
                })
              }
              className="inline-flex min-h-11 items-center rounded-md bg-primary px-5 text-sm font-semibold text-primary-foreground disabled:opacity-60"
            >
              {busy ? "Saving…" : "Save"}
            </button>
            <button
              type="button"
              onClick={() => {
                setDraft(null);
                setOpenId(null);
              }}
              className="text-sm font-semibold underline"
            >
              Cancel
            </button>
            {message && <p className="text-sm text-muted-foreground">{message}</p>}
          </div>
        </div>
      ) : (
        <ul className="mt-6 grid gap-3">
          {rows.map((row) => (
            <li
              key={String(row["id"])}
              className="flex flex-wrap items-center justify-between gap-4 rounded-lg border border-border bg-card px-5 py-4"
            >
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold">{label(row)}</p>
                <p className="text-xs text-muted-foreground">
                  {row["published"] === false ? "Hidden" : "Published"}
                  {row["category"] ? ` · ${String(row["category"])}` : ""}
                </p>
              </div>
              <div className="flex gap-4 text-xs font-semibold">
                <button
                  type="button"
                  onClick={() => {
                    setOpenId(String(row["id"]));
                    setDraft(row);
                  }}
                  className="text-primary underline"
                >
                  Edit
                </button>
                <button
                  type="button"
                  onClick={async () => {
                    if (!confirm(`Delete “${label(row)}”?`)) return;
                    await deleteRow(table, String(row["id"]));
                    void reload();
                  }}
                  className="text-destructive underline"
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
      {openId && null}
    </div>
  );
}
