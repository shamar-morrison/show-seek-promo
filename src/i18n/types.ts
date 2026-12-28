import type { Brand } from "../components/BrandTile";
import type { Guide } from "../guides/types";
import type { Faq } from "../seo";
import type { Locale } from "./locales";

export type FeatureId = "progress" | "lists" | "shuffle" | "mood" | "reminders" | "share";

type NavItem = { label: string; href: string };

/** All copy of the shared layout, the homepage and the frame around a guide. English is in en.ts. */
export type Messages = {
  nav: {
    label: string;
    logo: string;
    openMenu: string;
    closeMenu: string;
    items: NavItem[];
    download: NavItem;
  };
  language: { label: string; onlyEnglish: string };
  /** Follows every link to a page that only exists in English. Unused in English. */
  inEnglish: string;
  store: {
    badge: { src: string; width: number; height: number };
    googlePlay: string;
    /** Left out where the page makes no claim about iOS. */
    appStore?: { label: string; tooltip: string; soon: string };
  };
  hero: { eyebrow: string; heading: string; body: string; homeAlt: string; detailAlt: string };
  features: {
    heading: string;
    intro: string;
    tabs: string;
    items: Record<FeatureId, { title: string; body: string; alt: string }>;
  };
  reviews: {
    heading: string;
    intro: string;
    rated: (rating: number) => string;
    read: (name: string) => string;
    from: string;
    readAll: string;
    openQuote: string;
    closeQuote: string;
    /** Translated quotes by reviewer name; the originals are in content.ts. */
    quotes?: Record<string, string>;
  };
  imports: {
    heading: string;
    intro: string;
    sources: Record<Brand, { title: string; body: string; link: string; note?: string }>;
  };
  faq: { heading: string; items: Faq[] };
  download: { heading: string; body: string };
  guide: {
    breadcrumb: string;
    home: string;
    /** The guides overview only exists in English, so translated guides leave it out of their breadcrumbs. */
    guides?: string;
    updated: string;
    formatDate: (iso: string) => string;
    keepReading: string;
    read: string;
    logo: (brand: string) => string;
  };
  footer: {
    tagline: string;
    product: string;
    guides: string;
    /** By guide slug; without one, the guide's own label is used. */
    guideLabels: Record<string, string>;
    compare: string;
    watchOrders: string;
    allWatchOrders: string;
    support: string;
    emailSupport: string;
    playListing: string;
    social: string;
    onX: string;
    rights: string;
    tmdb: string;
    privacy: string;
    terms: string;
    contact: string;
  };
};

/** One translated language: loaded only on its own pages (see main.tsx). */
export type LocalePack = {
  locale: Locale;
  messages: Messages;
  home: { title: string; description: string; appDescription: string; updated: string };
  guide: Guide;
};
