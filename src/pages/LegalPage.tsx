import { Link } from "react-router-dom";
import { Breadcrumbs } from "../components/Breadcrumbs";
import { legalDocs, type LegalDoc } from "../legal";
import { formatDate, pageHeading, prose, sectionHeading as h2 } from "../styles";

// Adds what the legal text uses beyond the shared prose styles: numbered lists, sub-headings and plain text links.
const legalProse = `${prose} [&_ol]:mt-4 [&_ol]:list-decimal [&_ol]:space-y-3 [&_ol]:pl-5 [&_h3]:mt-8 [&_h3]:font-semibold [&_h3]:text-fg [&_h3:first-child]:mt-0 [&_h3+p]:mt-2 [&_h3+ul]:mt-3`;

export function LegalPage({ doc }: { doc: LegalDoc }) {
  const other = legalDocs.find((d) => d.path !== doc.path);

  return (
    <article className="mx-auto max-w-3xl px-4 pt-10 pb-24 sm:px-6 lg:pt-14">
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: doc.label, path: doc.path },
        ]}
      />

      <header className="mt-10">
        <h1 className={pageHeading}>{doc.h1}</h1>
        <p className="mt-5 text-sm text-muted">
          Last updated <time dateTime={doc.updated}>{formatDate(doc.updated)}</time>
        </p>
        <div className={`${legalProse} text-lg text-fg/80`}>{doc.intro}</div>
      </header>

      <nav aria-labelledby="contents-title" className="mt-12 rounded-3xl border border-line bg-surface p-6 sm:p-8">
        <h2 id="contents-title" className="text-sm font-semibold tracking-wide text-muted uppercase">
          On this page
        </h2>
        <ol className="mt-4 grid gap-x-8 gap-y-2.5 sm:grid-cols-2">
          {doc.sections.map((s) => (
            <li key={s.id}>
              <a href={`#${s.id}`} className="text-sm text-fg/80 transition-colors hover:text-accent">
                {s.heading}
              </a>
            </li>
          ))}
        </ol>
      </nav>

      {doc.sections.map((s) => (
        <section key={s.id} id={s.id} aria-labelledby={`${s.id}-title`} className="mt-16">
          <h2 id={`${s.id}-title`} className={h2}>
            {s.heading}
          </h2>
          <div className={legalProse}>{s.body}</div>
        </section>
      ))}

      {other && (
        <p className="mt-16 border-t border-line pt-8 text-sm text-muted">
          See also our{" "}
          <Link to={other.path} className="text-accent underline underline-offset-4">
            {other.label}
          </Link>
          .
        </p>
      )}
    </article>
  );
}
