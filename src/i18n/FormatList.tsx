import type { ReactNode } from "react";

/** The export formats a translated guide describes, as the same cards the English guide uses. */
export function FormatList({ formats }: { formats: { name: string; body: ReactNode }[] }) {
  return (
    <dl className="mt-6 grid gap-3">
      {formats.map((f) => (
        <div key={f.name} className="rounded-2xl border border-line bg-surface p-5">
          <dt className="font-semibold text-fg">{f.name}</dt>
          <dd className="mt-1.5 text-muted">{f.body}</dd>
        </div>
      ))}
    </dl>
  );
}
