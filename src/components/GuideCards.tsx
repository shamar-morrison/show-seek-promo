import { guidePath, type Guide } from "../guides";
import { useLocale } from "../i18n/context";
import { BrandTile } from "./BrandTile";
import { EnglishMark, SiteLink } from "./SiteLink";

/**
 * Linked cards for a set of guides. The card title doubles as keyword-rich anchor text.
 * Translated pages describe the English guides in their own language and mark the links.
 */
export function GuideCards({ guides, headingLevel: H = "h2" }: { guides: Guide[]; headingLevel?: "h2" | "h3" }) {
  const { pack, messages } = useLocale();
  return (
    <ul className="grid gap-4 md:grid-cols-2">
      {guides.map((g) => (
        <li key={g.slug}>
          <SiteLink
            to={guidePath(g.slug)}
            mark={false}
            className="group flex h-full flex-col items-start rounded-3xl border border-line bg-surface p-7 transition-colors hover:border-white/20"
          >
            <BrandTile brand={g.brand} size="md" />
            <H className="mt-5 font-display text-xl font-bold tracking-tight text-balance">{pack ? messages.imports.sources[g.brand].title : g.h1.replace(/\.$/, "")}</H>
            <p className="mt-2 leading-relaxed text-muted">{pack ? messages.imports.sources[g.brand].body : g.summary}</p>
            <span className="mt-auto pt-5 text-sm font-semibold text-accent group-hover:underline">
              {messages.guide.read}
              {pack && <EnglishMark />} →
            </span>
          </SiteLink>
        </li>
      ))}
    </ul>
  );
}
