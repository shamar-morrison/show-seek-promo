// Google Analytics for the website. Only Cloudflare's build has VITE_GA_MEASUREMENT_ID, so local builds measure nothing.
// Everything here fails quietly: no page and no link may depend on it.
import { links } from "./content";

const ID = import.meta.env.VITE_GA_MEASUREMENT_ID;

export type ClickPlace = "hero" | "bottom_cta" | "footer" | "watch_order" | "compare";

/**
 * Visitors from here are never measured, because Google's cookies would need their permission first:
 * the EU with its outermost regions, the rest of the EEA, the United Kingdom with its islands, and Switzerland.
 */
const NOT_MEASURED = new Set(
  (
    "AT BE BG HR CY CZ DK EE FI FR DE GR HU IE IT LV LT LU MT NL PL PT RO SK SI ES SE " +
    "AX GF GP MF MQ RE YT IS LI NO GB GG GI IM JE CH"
  ).split(" "),
);

/** By the country Cloudflare sees. Without a clear answer (also XX for unknown and T1 for Tor) nothing is measured. */
async function mayMeasure() {
  const res = await fetch("/cdn-cgi/trace");
  const country = res.ok && /^loc=([A-Z]{2})$/m.exec(await res.text())?.[1];
  return !!country && country !== "XX" && !NOT_MEASURED.has(country);
}

declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

/** Google's tag only reads `arguments` objects from its queue, not arrays with the same values. */
const gtag: (...args: unknown[]) => void = function () {
  (window.dataLayer ??= []).push(arguments);
};

let state: "waiting" | "on" | "off" = ID ? "waiting" : "off";
/** What happened before the country was known. */
let waiting: (() => void)[] = [];

function whenOn(measure: () => void) {
  if (state === "on") measure();
  else if (state === "waiting") waiting.push(measure);
}

// ── Where the visit came from ──────────────────────────────────────────────

const UTM = ["utm_source", "utm_medium", "utm_campaign", "utm_content"] as const;
type Visit = Partial<Record<(typeof UTM)[number], string>>;
const STORED = "visit";
/** From this page's own address, else from an earlier page in the same tab. */
let visit: Visit = {};
let landing: Visit = {};
/** ?ga_debug=1 in the address shows this page's events in Google's DebugView. */
let debug = false;

function readVisit() {
  const query = new URLSearchParams(location.search);
  debug = query.has("ga_debug");
  for (const key of UTM) {
    // Anyone can write anything into an address, so only short, plain names are taken over.
    const value = query.get(key);
    if (value && /^[\w.-]{1,40}$/.test(value)) landing[key] = value;
  }
  if (!landing.utm_source) landing = {};
  visit = landing;
  // The site itself uses no query. Left in the address, it would make a jump to /#faq load (and count) the page again,
  // and a copied link would pass this visit's source on to other people.
  if (location.search) history.replaceState(history.state, "", location.pathname + location.hash);
}

/**
 * The menu loads pages anew, which forgets everything, so the source is kept while the tab is open.
 * Only once the visit may be measured: elsewhere the storage isn't even read.
 */
function keepVisit() {
  try {
    if (landing.utm_source) sessionStorage.setItem(STORED, JSON.stringify(landing));
    else visit = JSON.parse(sessionStorage.getItem(STORED) ?? "{}");
  } catch {
    // Storage can be blocked. Then the source is known on this page only.
  }
}

/** Also tells the store where the visit came from, so the app's own Google Analytics can say what led to an install. */
export function playStoreUrl(place: ClickPlace) {
  if (state !== "on") return links.playStore;
  const source = visit.utm_source ? visit : { utm_source: "show-seek.app", utm_medium: "website", utm_content: place };
  return `${links.playStore}&referrer=${encodeURIComponent(new URLSearchParams(source).toString())}`;
}

// ── What is measured ───────────────────────────────────────────────────────

let lastPath: string | null = null;

/** Once per page: a jump to a section of the same page isn't a new view. */
export function trackPage(path: string, title: string) {
  if (path === lastPath) return;
  // Of the address only the page and the source are passed on, never anything else that was added to a link.
  const query = lastPath === null && landing.utm_source ? `?${new URLSearchParams(landing)}` : "";
  const page = {
    page_title: title,
    page_location: location.origin + path + query,
    ...(lastPath !== null && { page_referrer: location.origin + lastPath }),
  };
  lastPath = path;
  whenOn(() => {
    gtag("set", page);
    gtag("event", "page_view");
  });
}

const visitSource = () => visit.utm_source ?? "none";

/** Google refuses event names that begin with "google_", "ga_" or "firebase_". */
export const trackDownload = (place: ClickPlace) =>
  whenOn(() => gtag("event", "play_store_click", { button_location: place, visit_source: visitSource() }));

export const trackReview = () =>
  whenOn(() => gtag("event", "review_click", { button_location: "reviews", visit_source: visitSource() }));

/** Before the first render, so that the page's address is read before anything can change it. */
export async function startAnalytics() {
  if (!ID) return;
  readVisit();
  const measured = await mayMeasure().catch(() => false);
  state = measured ? "on" : "off";
  if (measured) {
    keepVisit();
    gtag("js", new Date());
    gtag("set", { allow_google_signals: false, allow_ad_personalization_signals: false });
    // The app reports page views itself, once it has set the title.
    gtag("config", ID, { send_page_view: false, ...(debug && { debug_mode: true }) });
    for (const measure of waiting) measure();
    const script = document.createElement("script");
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${ID}`;
    document.head.append(script);
  }
  waiting = [];
}
