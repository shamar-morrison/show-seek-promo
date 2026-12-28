import { homeFaqs } from "./faq";
import { apps, compareFaqs, compareMeta, COMPARE_PATH } from "./compare/tvTimeAlternatives";
import { resolveEntry, watchOrders, watchPath, type WatchOrder } from "./watch";
import { guidePath, guides, type Guide } from "./guides";
import { absoluteUrl, breadcrumbLd, faqPageLd, howToLd, type PageMeta } from "./seo";
import { links } from "./content";
import { alternatesFor, translatedPage } from "./i18n/locales";
import { legalDocs, type LegalDoc } from "./legal";

// Every English page and its <head> (the translated ones are in i18n/pages.ts). scripts/prerender.mjs renders each path to static HTML and builds the
// sitemap from this list; App.tsx sets document.title from it on client-side navigation.

export const guidesIndexPath = "/guides";
export const watchIndexPath = "/watch";

const home: PageMeta = {
  path: "/",
  file: "index.html",
  title: "ShowSeek: Movie & TV Tracker",
  description:
    "Track episodes, build watchlists, rate movies and shows, and get release reminders. ShowSeek keeps everything you watch in one place.",
  ogDescription:
    "Track your movies and shows across streaming providers. Episode progress, watchlists, ratings and release reminders.",
  updated: "2026-12-28",
  alternates: alternatesFor("home"),
  jsonLd: [
    // No aggregateRating: ratings live on Google Play, and Google's guidelines bar aggregating them from other sites.
    {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: "ShowSeek",
      url: absoluteUrl("/"),
      description: "Track episodes, build watchlists, rate movies and shows, and get release reminders.",
      operatingSystem: "ANDROID",
      applicationCategory: "EntertainmentApplication",
      installUrl: links.playStore,
      offers: { "@type": "Offer", price: 0 },
    },
    faqPageLd(homeFaqs),
  ],
};

const guidesIndex: PageMeta = {
  path: guidesIndexPath,
  file: "guides.html",
  title: "ShowSeek Guides: Import and Sync Your Watch History",
  description:
    "Step-by-step guides for moving your watch history to ShowSeek: import from TV Time, IMDb, Simkl and Showly, sync with Trakt, and track Stremio automatically.",
  updated: "2026-11-11",
  jsonLd: [
    breadcrumbLd([
      { name: "Home", path: "/" },
      { name: "Guides", path: guidesIndexPath },
    ]),
  ],
};

function guideMeta(guide: Guide): PageMeta {
  const path = guidePath(guide.slug);
  const translated = translatedPage(path);
  return {
    path,
    file: `guides/${guide.slug}.html`,
    title: guide.title,
    description: guide.description,
    updated: guide.updated,
    alternates: translated && alternatesFor(translated.key),
    jsonLd: [
      howToLd({ name: guide.stepsHeading, description: guide.description, path, steps: guide.steps }),
      faqPageLd(guide.faqs),
      breadcrumbLd([
        { name: "Home", path: "/" },
        { name: "Guides", path: guidesIndexPath },
        { name: guide.label, path },
      ]),
    ],
  };
}

const watchIndex: PageMeta = {
  path: watchIndexPath,
  file: "watch.html",
  title: "Watch Orders for Anime and Movie Franchises | ShowSeek",
  description:
    "Release order, chronological order and where to start for Monogatari, Fate, Attack on Titan, Gundam, Mission: Impossible, John Wick, Conjuring and X-Men.",
  updated: "2026-11-11",
  jsonLd: [
    breadcrumbLd([
      { name: "Home", path: "/" },
      { name: "Watch orders", path: watchIndexPath },
    ]),
  ],
};

function watchOrderMeta(order: WatchOrder): PageMeta {
  const path = watchPath(order.slug);
  const primary = order.lists[0];
  return {
    path,
    file: `watch/${order.slug}.html`,
    title: order.title,
    description: order.description,
    updated: order.updated,
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "ItemList",
        name: primary.heading,
        url: `${absoluteUrl(path)}#${primary.id}`,
        itemListOrder: "https://schema.org/ItemListOrderAscending",
        numberOfItems: primary.entries.length,
        itemListElement: primary.entries.map((entry, i) => {
          const e = resolveEntry(entry);
          return { "@type": "ListItem", position: i + 1, name: e.year ? `${e.displayTitle} (${e.year})` : e.displayTitle };
        }),
      },
      faqPageLd(order.faqs),
      breadcrumbLd([
        { name: "Home", path: "/" },
        { name: "Watch orders", path: watchIndexPath },
        { name: order.name, path },
      ]),
    ],
  };
}

const tvTimeAlternatives: PageMeta = {
  path: COMPARE_PATH,
  file: "compare/tv-time-alternatives.html",
  title: compareMeta.title,
  description: compareMeta.description,
  updated: compareMeta.updated,
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "TV Time alternatives compared",
      url: `${absoluteUrl(COMPARE_PATH)}#compared`,
      numberOfItems: apps.length,
      itemListElement: apps.map((app, i) => ({ "@type": "ListItem", position: i + 1, name: app.name })),
    },
    faqPageLd(compareFaqs),
    breadcrumbLd([
      { name: "Home", path: "/" },
      { name: "TV Time alternatives", path: COMPARE_PATH },
    ]),
  ],
};

function legalMeta(doc: LegalDoc): PageMeta {
  return {
    path: doc.path,
    file: doc.file,
    title: doc.title,
    description: doc.description,
    updated: doc.updated,
    jsonLd: [
      breadcrumbLd([
        { name: "Home", path: "/" },
        { name: doc.label, path: doc.path },
      ]),
    ],
  };
}

export const pages: PageMeta[] = [
  home,
  guidesIndex,
  ...guides.map(guideMeta),
  tvTimeAlternatives,
  watchIndex,
  ...watchOrders.map(watchOrderMeta),
  ...legalDocs.map(legalMeta),
];

export const pageForPath = (pathname: string, from: PageMeta[] = pages) => {
  const path = pathname.replace(/\/+$/, "") || "/";
  return from.find((p) => p.path === path);
};
