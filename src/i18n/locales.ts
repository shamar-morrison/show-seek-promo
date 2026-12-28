// The translated pages: which languages exist, and each one's URLs. Everything that links the versions of a page
// (hreflang, the language switcher, marks on English-only links) is derived from this table, so it always agrees.

export type PageKey = "home" | "guide";

export type Locale = {
  code: "en" | "es" | "pt" | "fr" | "de" | "it";
  /** <html lang>. */
  lang: string;
  /** Wider than `lang` for Portuguese: this is the only Portuguese version, so it serves every Portuguese speaker. */
  hreflang: string;
  /** The language's own name for itself. */
  name: string;
} & Record<PageKey, string>;

export const locales: Locale[] = [
  { code: "en", lang: "en", hreflang: "en", name: "English", home: "/", guide: "/guides/tv-time-import" },
  { code: "es", lang: "es", hreflang: "es", name: "Español", home: "/es", guide: "/es/guias/importar-tv-time" },
  { code: "pt", lang: "pt-BR", hreflang: "pt", name: "Português (Brasil)", home: "/pt", guide: "/pt/guias/importar-tv-time" },
  { code: "fr", lang: "fr", hreflang: "fr", name: "Français", home: "/fr", guide: "/fr/guides/importer-tv-time" },
  { code: "de", lang: "de", hreflang: "de", name: "Deutsch", home: "/de", guide: "/de/anleitungen/tv-time-importieren" },
  { code: "it", lang: "it", hreflang: "it", name: "Italiano", home: "/it", guide: "/it/guide/importare-da-tv-time" },
];

export const localeByCode = (code: Locale["code"]) => locales.find((l) => l.code === code)!;

/** The language and page behind a path, or undefined for a page that only exists in English (404s included). */
export function translatedPage(pathname: string): { locale: Locale; key: PageKey } | undefined {
  const path = pathname.replace(/\/+$/, "") || "/";
  for (const locale of locales) {
    if (locale.home === path) return { locale, key: "home" };
    if (locale.guide === path) return { locale, key: "guide" };
  }
}

export type Alternate = { hreflang: string; path: string };

/** Every version of a page, itself included, plus x-default. The same list goes on each of them. */
export const alternatesFor = (key: PageKey): Alternate[] => [
  ...locales.map((l) => ({ hreflang: l.hreflang, path: l[key] })),
  { hreflang: "x-default", path: localeByCode("en")[key] },
];
