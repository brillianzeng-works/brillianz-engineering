import { useEffect, useMemo, useRef, useState } from "react";
import {
  listRows,
  listSettings,
  saveRow,
  deleteRow,
  uploadMediaFile,
  deleteMediaFile,
  type Row,
} from "@/lib/cms-admin";
import { CATEGORY_LABELS } from "@/lib/cms-types";
import { Field, AreaField, useSaver } from "./fields";

const CATEGORIES = Object.keys(CATEGORY_LABELS);

type Draft = Row;

/** Full media library: upload, replace, edit metadata, assign, search, filter and delete. */
export function MediaPanel() {
  const [rows, setRows] = useState<Row[] | null>(null);
  const [projects, setProjects] = useState<Row[]>([]);
  const [services, setServices] = useState<Row[]>([]);
  const [usedUrls, setUsedUrls] = useState<Set<string>>(new Set());
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [kind, setKind] = useState("all");
  const [draft, setDraft] = useState<Draft | null>(null);
  const { busy, message, run, setMessage } = useSaver();
  const uploadRef = useRef<HTMLInputElement>(null);
  const replaceRef = useRef<HTMLInputElement>(null);

  const reload = async () => {
    try {
      const [media, proj, svc, settings] = await Promise.all([
        listRows("media"),
        listRows("projects"),
        listRows("services"),
        listSettings(),
      ]);
      setRows(media);
      setProjects(proj);
      setServices(svc);
      const used = new Set<string>();
      for (const p of proj) {
        if (p["cover_url"]) used.add(String(p["cover_url"]));
        for (const g of (p["gallery"] as string[] | null) ?? []) used.add(String(g));
        if (p["video_url"]) used.add(String(p["video_url"]));
      }
      for (const s of svc) {
        if (s["banner_url"]) used.add(String(s["banner_url"]));
        if (s["video_url"]) used.add(String(s["video_url"]));
      }
      const home = (settings["home"] ?? {}) as Record<string, unknown>;
      const about = (settings["about"] ?? {}) as Record<string, unknown>;
      for (const v of [home["hero_image"], home["about_image"], about["image"]])
        if (v) used.add(String(v));
      setUsedUrls(used);
    } catch (e: unknown) {
      setMessage(e instanceof Error ? e.message : "Could not load the media library.");
    }
  };

  useEffect(() => {
    void reload();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return (rows ?? []).filter((r) => {
      if (category !== "all" && String(r["category"]) !== category) return false;
      if (kind !== "all" && String(r["kind"]) !== kind) return false;
      if (!q) return true;
      return [r["title"], r["alt"], r["caption"], r["category"], r["url"]]
        .map((v) => String(v ?? "").toLowerCase())
        .some((v) => v.includes(q));
    });
  }, [rows, query, category, kind]);

  const upload = (file: File) =>
    run(async () => {
      const { url } = await uploadMediaFile(file);
      const isVideo = file.type.startsWith("video");
      await saveRow("media", {
        url,
        kind: isVideo ? "video" : "image",
        category: category === "all" ? "general" : category,
        title: file.name.replace(/\.[^.]+$/, ""),
        alt: "",
        published: true,
        sort: (rows?.length ?? 0) + 1,
      });
      await reload();
      return `Uploaded ${file.name}.`;
    });

  const replace = (row: Row, file: File) =>
    run(async () => {
      const { url } = await uploadMediaFile(file);
      const oldUrl = String(row["url"]);
      await saveRow("media", {
        id: row["id"],
        url,
        kind: file.type.startsWith("video") ? "video" : "image",
      });
      await deleteMediaFile(oldUrl);
      await reload();
      setDraft(null);
      return "File replaced everywhere this media item is shown.";
    });

  const remove = (row: Row) =>
    run(async () => {
      const url = String(row["url"]);
      const inUse = usedUrls.has(url);
      const warning = inUse
        ? "WARNING: this file is currently used by a project, service or page banner. Deleting it will leave a broken image there.\n\n"
        : "";
      if (!confirm(`${warning}Delete “${String(row["title"] ?? url)}” permanently?`)) return "";
      await deleteRow("media", String(row["id"]));
      await deleteMediaFile(url);
      await reload();
      return "Media deleted.";
    });

  if (!rows)
    return (
      <div>
        <p className="text-sm text-muted-foreground">Loading media library…</p>
        {message && <p className="mt-2 text-sm text-destructive">{message}</p>}
      </div>
    );

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h3 className="text-lg font-bold">Media library</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            {rows.length} items · uploads are stored securely and stay available after refreshing.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <input
            ref={uploadRef}
            type="file"
            accept="image/*,video/*"
            multiple
            className="hidden"
            onChange={async (e) => {
              const files = Array.from(e.target.files ?? []);
              for (const f of files) await upload(f);
              if (uploadRef.current) uploadRef.current.value = "";
            }}
          />
          <button
            type="button"
            disabled={busy}
            onClick={() => uploadRef.current?.click()}
            className="inline-flex min-h-11 items-center rounded-md bg-primary px-5 text-sm font-semibold text-primary-foreground disabled:opacity-60"
          >
            {busy ? "Working…" : "Upload photos / videos"}
          </button>
        </div>
      </div>

      {message && <p className="mt-4 text-sm text-muted-foreground">{message}</p>}

      <div className="mt-6 grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto_auto]">
        <label className="block">
          <span className="sr-only">Search media</span>
          <input
            type="search"
            placeholder="Search by title, caption or alt text…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
          />
        </label>
        <label className="block">
          <span className="sr-only">Filter by category</span>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
          >
            <option value="all">All categories</option>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {CATEGORY_LABELS[c]}
              </option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="sr-only">Filter by type</span>
          <select
            value={kind}
            onChange={(e) => setKind(e.target.value)}
            className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
          >
            <option value="all">Photos & videos</option>
            <option value="image">Photos</option>
            <option value="video">Videos</option>
          </select>
        </label>
      </div>

      {draft && (
        <div className="mt-8 rounded-xl border border-border bg-card p-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <h4 className="font-bold">Edit media</h4>
            {usedUrls.has(String(draft["url"])) && (
              <p className="rounded-md bg-secondary px-3 py-1 text-xs font-semibold">
                In use on the website
              </p>
            )}
          </div>
          <div className="mt-5 grid gap-5 md:grid-cols-[220px_minmax(0,1fr)]">
            <div>
              {String(draft["kind"]) === "video" ? (
                <video
                  src={String(draft["url"])}
                  poster={String(draft["poster_url"] ?? "")}
                  controls
                  className="w-full rounded-lg"
                />
              ) : (
                <img
                  src={String(draft["url"])}
                  alt={String(draft["alt"] ?? "")}
                  className="aspect-square w-full rounded-lg object-cover"
                />
              )}
              <input
                ref={replaceRef}
                type="file"
                accept="image/*,video/*"
                className="hidden"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) void replace(draft, f);
                }}
              />
              <button
                type="button"
                disabled={busy}
                onClick={() => replaceRef.current?.click()}
                className="mt-3 w-full rounded-md border border-border px-3 py-2 text-xs font-semibold disabled:opacity-60"
              >
                Replace file
              </button>
            </div>
            <div className="grid gap-5">
              <Field
                label="Title"
                value={String(draft["title"] ?? "")}
                onChange={(v) => setDraft({ ...draft, title: v })}
              />
              <Field
                label="Alt text (for accessibility and SEO)"
                value={String(draft["alt"] ?? "")}
                onChange={(v) => setDraft({ ...draft, alt: v })}
              />
              <AreaField
                label="Caption"
                rows={2}
                value={String(draft["caption"] ?? "")}
                onChange={(v) => setDraft({ ...draft, caption: v })}
              />
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block">
                  <span className="text-sm font-semibold">Category</span>
                  <select
                    value={String(draft["category"] ?? "general")}
                    onChange={(e) => setDraft({ ...draft, category: e.target.value })}
                    className="mt-2 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {CATEGORY_LABELS[c]}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="block">
                  <span className="text-sm font-semibold">Assign to project</span>
                  <select
                    value={String(draft["project_slug"] ?? "")}
                    onChange={(e) =>
                      setDraft({ ...draft, project_slug: e.target.value || null })
                    }
                    className="mt-2 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                  >
                    <option value="">Not assigned</option>
                    {projects.map((p) => (
                      <option key={String(p["slug"])} value={String(p["slug"])}>
                        {String(p["title"])}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="block">
                  <span className="text-sm font-semibold">Assign to service</span>
                  <select
                    value={String(draft["service_slug"] ?? "")}
                    onChange={(e) =>
                      setDraft({ ...draft, service_slug: e.target.value || null })
                    }
                    className="mt-2 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                  >
                    <option value="">Not assigned</option>
                    {services.map((s) => (
                      <option key={String(s["slug"])} value={String(s["slug"])}>
                        {String(s["title"])}
                      </option>
                    ))}
                  </select>
                </label>
                <Field
                  label="Order"
                  type="number"
                  value={String(draft["sort"] ?? 0)}
                  onChange={(v) => setDraft({ ...draft, sort: Number(v) || 0 })}
                />
              </div>
              {String(draft["kind"]) === "video" && (
                <Field
                  label="Video poster image URL"
                  value={String(draft["poster_url"] ?? "")}
                  onChange={(v) => setDraft({ ...draft, poster_url: v })}
                />
              )}
              <div className="flex flex-wrap gap-6">
                <label className="flex items-center gap-3 text-sm font-semibold">
                  <input
                    type="checkbox"
                    className="size-4"
                    checked={Boolean(draft["featured"])}
                    onChange={(e) => setDraft({ ...draft, featured: e.target.checked })}
                  />
                  Featured
                </label>
                <label className="flex items-center gap-3 text-sm font-semibold">
                  <input
                    type="checkbox"
                    className="size-4"
                    checked={draft["published"] !== false}
                    onChange={(e) => setDraft({ ...draft, published: e.target.checked })}
                  />
                  Published
                </label>
                <label className="flex items-center gap-3 text-sm font-semibold">
                  <input
                    type="checkbox"
                    className="size-4"
                    checked={Boolean(draft["landscape"])}
                    onChange={(e) => setDraft({ ...draft, landscape: e.target.checked })}
                  />
                  Landscape
                </label>
              </div>
              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  disabled={busy}
                  onClick={() =>
                    void run(async () => {
                      await saveRow("media", draft);
                      setDraft(null);
                      await reload();
                      return "Media updated and live on the website.";
                    })
                  }
                  className="inline-flex min-h-11 items-center rounded-md bg-primary px-5 text-sm font-semibold text-primary-foreground disabled:opacity-60"
                >
                  {busy ? "Saving…" : "Save"}
                </button>
                <button
                  type="button"
                  onClick={() => setDraft(null)}
                  className="text-sm font-semibold underline"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <ul className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {visible.map((row) => (
          <li
            key={String(row["id"])}
            className="overflow-hidden rounded-lg border border-border bg-card"
          >
            <div className="relative aspect-square bg-secondary">
              {String(row["kind"]) === "video" ? (
                <img
                  src={String(row["poster_url"] ?? "")}
                  alt=""
                  className="size-full object-cover"
                />
              ) : (
                <img
                  src={String(row["url"])}
                  alt={String(row["alt"] ?? row["title"] ?? "")}
                  loading="lazy"
                  className="size-full object-cover"
                />
              )}
              {Boolean(row["featured"]) && (
                <span className="absolute left-2 top-2 rounded bg-[color:var(--accent)] px-2 py-0.5 text-[10px] font-bold text-accent-foreground">
                  Featured
                </span>
              )}
              {String(row["kind"]) === "video" && (
                <span className="absolute right-2 top-2 rounded bg-background/90 px-2 py-0.5 text-[10px] font-bold">
                  Video
                </span>
              )}
            </div>
            <div className="p-3">
              <p className="truncate text-xs font-semibold">
                {String(row["title"] ?? row["url"])}
              </p>
              <p className="mt-0.5 truncate text-[11px] text-muted-foreground">
                {String(row["category"])}
                {row["published"] === false ? " · hidden" : ""}
                {usedUrls.has(String(row["url"])) ? " · in use" : ""}
              </p>
              <div className="mt-2 flex gap-3 text-[11px] font-semibold">
                <button type="button" onClick={() => setDraft(row)} className="text-primary underline">
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => void remove(row)}
                  className="text-destructive underline"
                >
                  Delete
                </button>
              </div>
            </div>
          </li>
        ))}
      </ul>
      {!visible.length && (
        <p className="mt-8 text-sm text-muted-foreground">
          No media matches those filters. Upload files or clear the filters.
        </p>
      )}
    </div>
  );
}
