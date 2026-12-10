import type { ReactNode } from "react";
import { links } from "../content";

// Building blocks for the legal documents. Plain <p>, <ul>, <ol>, <h3> and <strong> inside a section body are
// styled by the page's prose class; these cover the parts that need more than that.

export function Email() {
  return <a href={`mailto:${links.email}`}>{links.email}</a>;
}

/** A highlighted box for the commitments and warnings a reader should not miss. */
export function Callout({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="mt-6 rounded-2xl border border-accent/30 bg-accent-fill/10 p-5 sm:p-6">
      <p className="font-semibold text-fg">{title}</p>
      <div className="mt-3">{children}</div>
    </div>
  );
}

/** A quiet surface card, for asides such as region-specific rights. */
export function Card({ title, children }: { title?: string; children: ReactNode }) {
  return (
    <div className="mt-6 rounded-2xl border border-line bg-surface p-5 sm:p-6">
      {title && <h3 className="!mt-0">{title}</h3>}
      <div className={title ? "mt-3" : undefined}>{children}</div>
    </div>
  );
}

export function LegalTable({ head, rows }: { head: string[]; rows: string[][] }) {
  return (
    <div className="mt-6 overflow-x-auto rounded-2xl border border-line">
      <table className="w-full min-w-[520px] border-collapse text-left text-sm">
        <thead>
          <tr className="border-b border-line">
            {head.map((h) => (
              <th key={h} scope="col" className="bg-surface-2 px-4 py-3 font-semibold text-fg">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {rows.map((row) => (
            <tr key={row[0]}>
              {row.map((cell, i) =>
                i === 0 ? (
                  <th key={i} scope="row" className="px-4 py-3 font-medium text-fg">
                    {cell}
                  </th>
                ) : (
                  <td key={i} className="px-4 py-3 text-muted">
                    {cell}
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
