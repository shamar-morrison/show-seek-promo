import { BrandTile, type Brand } from "../components/BrandTile";
import { Reveal } from "../components/Reveal";
import { SiteLink } from "../components/SiteLink";
import { guidePath } from "../guides";
import { useLocale } from "../i18n/context";

/** Each service with its guide's slug. The texts are in the messages (i18n/en.ts and i18n/locales). */
const sources: { brand: Brand; guide: string }[] = [
  { brand: "trakt", guide: "trakt-sync" },
  { brand: "imdb", guide: "imdb-import" },
  { brand: "simkl", guide: "simkl-import" },
  { brand: "showly", guide: "showly-import" },
  { brand: "tvtime", guide: "tv-time-import" },
  { brand: "stremio", guide: "stremio-sync" },
];

// 6 cards: two rows of 3 on desktop, three rows of 2 on tablet.

export function Imports() {
  const { locale, messages } = useLocale();
  const { imports } = messages;
  return (
    <section aria-labelledby="imports-title" className="border-y border-line">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
        <Reveal className="flex flex-col items-center text-center">
          <h2 id="imports-title" className="font-display text-4xl font-bold tracking-tighter text-balance md:text-5xl">
            {imports.heading}
          </h2>
          <p className="mt-4 max-w-[46ch] text-lg leading-relaxed text-muted">
            {imports.intro}
          </p>
        </Reveal>
        <div className="mx-auto mt-12 grid max-w-6xl gap-4 md:grid-cols-2 lg:grid-cols-3">
          {sources.map(({ brand, guide }, i) => {
            const s = imports.sources[brand];
            return (
              <Reveal key={brand} index={i + 1} className={`flex flex-col items-start rounded-3xl border border-line bg-surface p-8`}>
                <BrandTile brand={brand} />
                <h3 className="mt-6 font-display text-2xl font-bold tracking-tight">{s.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{s.body}</p>
                <div className="mt-auto flex items-end justify-between gap-4 self-stretch pt-6">
                  <SiteLink
                    to={brand === "tvtime" ? locale.guide : guidePath(guide)}
                    className="text-sm font-semibold text-accent hover:underline"
                  >
                    {s.link} →
                  </SiteLink>
                  {s.note && <p className="ml-auto text-right text-xs text-muted italic">{s.note}*</p>}
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
