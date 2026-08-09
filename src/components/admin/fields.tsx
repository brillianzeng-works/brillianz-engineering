import { useState } from "react";

const inputCls =
  "mt-2 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

export function Field({
  label,
  value,
  onChange,
  type = "text",
  hint,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  hint?: string;
}) {
  return (
    <label className="block">
      <span className="text-sm font-semibold">{label}</span>
      <input type={type} className={inputCls} value={value} onChange={(e) => onChange(e.target.value)} />
      {hint && <span className="mt-1 block text-xs text-muted-foreground">{hint}</span>}
    </label>
  );
}

export function AreaField({
  label,
  value,
  onChange,
  rows = 4,
  hint,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  rows?: number;
  hint?: string;
}) {
  return (
    <label className="block">
      <span className="text-sm font-semibold">{label}</span>
      <textarea rows={rows} className={inputCls} value={value} onChange={(e) => onChange(e.target.value)} />
      {hint && <span className="mt-1 block text-xs text-muted-foreground">{hint}</span>}
    </label>
  );
}

/** Edits a list of strings, one per line. */
export function LinesField({
  label,
  value,
  onChange,
  rows = 5,
  hint = "One item per line.",
}: {
  label: string;
  value: string[];
  onChange: (v: string[]) => void;
  rows?: number;
  hint?: string;
}) {
  return (
    <AreaField
      label={label}
      rows={rows}
      hint={hint}
      value={value.join("\n")}
      onChange={(v) =>
        onChange(
          v
            .split("\n")
            .map((s) => s.trim())
            .filter(Boolean),
        )
      }
    />
  );
}

export type Pair = { title: string; body: string };

export function PairRepeater({
  label,
  value,
  onChange,
  bodyLabel = "Description",
}: {
  label: string;
  value: Pair[];
  onChange: (v: Pair[]) => void;
  bodyLabel?: string;
}) {
  const set = (i: number, patch: Partial<Pair>) =>
    onChange(value.map((item, idx) => (idx === i ? { ...item, ...patch } : item)));

  return (
    <div>
      <p className="text-sm font-semibold">{label}</p>
      <div className="mt-3 grid gap-4">
        {value.map((item, i) => (
          <div key={i} className="rounded-lg border border-border p-4">
            <Field label="Title" value={item.title ?? ""} onChange={(v) => set(i, { title: v })} />
            <div className="mt-3">
              <AreaField
                label={bodyLabel}
                rows={3}
                value={item.body ?? ""}
                onChange={(v) => set(i, { body: v })}
              />
            </div>
            <button
              type="button"
              onClick={() => onChange(value.filter((_, idx) => idx !== i))}
              className="mt-3 text-xs font-semibold text-destructive underline"
            >
              Remove
            </button>
          </div>
        ))}
      </div>
      <button
        type="button"
        onClick={() => onChange([...value, { title: "", body: "" }])}
        className="mt-3 rounded-md border border-border px-3 py-2 text-xs font-semibold"
      >
        Add item
      </button>
    </div>
  );
}

export type Stat = { label: string; value: number; suffix: string };

export function StatRepeater({
  value,
  onChange,
}: {
  value: Stat[];
  onChange: (v: Stat[]) => void;
}) {
  const set = (i: number, patch: Partial<Stat>) =>
    onChange(value.map((item, idx) => (idx === i ? { ...item, ...patch } : item)));

  return (
    <div>
      <p className="text-sm font-semibold">Homepage statistics</p>
      <p className="mt-1 text-xs text-muted-foreground">
        Only publish numbers you can stand behind. Leave the list empty to hide the strip entirely.
      </p>
      <div className="mt-3 grid gap-4">
        {value.map((item, i) => (
          <div key={i} className="grid gap-3 rounded-lg border border-border p-4 sm:grid-cols-[1fr_100px_100px]">
            <Field label="Label" value={item.label ?? ""} onChange={(v) => set(i, { label: v })} />
            <Field
              label="Number"
              type="number"
              value={String(item.value ?? 0)}
              onChange={(v) => set(i, { value: Number(v) || 0 })}
            />
            <Field label="Suffix" value={item.suffix ?? ""} onChange={(v) => set(i, { suffix: v })} />
            <button
              type="button"
              onClick={() => onChange(value.filter((_, idx) => idx !== i))}
              className="justify-self-start text-xs font-semibold text-destructive underline sm:col-span-3"
            >
              Remove
            </button>
          </div>
        ))}
      </div>
      <button
        type="button"
        onClick={() => onChange([...value, { label: "", value: 0, suffix: "+" }])}
        className="mt-3 rounded-md border border-border px-3 py-2 text-xs font-semibold"
      >
        Add statistic
      </button>
    </div>
  );
}

export function SaveBar({
  onSave,
  busy,
  message,
}: {
  onSave: () => void;
  busy: boolean;
  message: string | null;
}) {
  return (
    <div className="mt-8 flex flex-wrap items-center gap-4">
      <button
        type="button"
        onClick={onSave}
        disabled={busy}
        className="inline-flex min-h-11 items-center rounded-md bg-primary px-5 text-sm font-semibold text-primary-foreground disabled:opacity-60"
      >
        {busy ? "Saving…" : "Save changes"}
      </button>
      {message && <p className="text-sm text-muted-foreground">{message}</p>}
    </div>
  );
}

export function useSaver() {
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const run = async (fn: () => Promise<string | void>) => {
    setBusy(true);
    setMessage(null);
    try {
      const result = await fn();
      setMessage(typeof result === "string" && result ? result : "Saved.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Something went wrong.");
    } finally {
      setBusy(false);
    }
  };

  return { busy, message, run, setMessage };
}
