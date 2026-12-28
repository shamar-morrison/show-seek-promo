import googlePlayBadge from "../assets/badges/google-play.webp";
import { navItems } from "../content";
import { homeFaqs } from "../faq";
import { formatDate } from "../styles";
import type { Messages } from "./types";

export const en: Messages = {
  nav: {
    label: "Main",
    logo: "ShowSeek home",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    items: navItems,
    download: { label: "Download", href: "/#download" },
  },
  language: { label: "Language", onlyEnglish: "This page is only available in English. These links open the homepage." },
  inEnglish: "in English",
  store: {
    badge: { src: googlePlayBadge, width: 564, height: 168 },
    googlePlay: "Get it on Google Play",
    appStore: {
      label: "Download on the App Store, coming soon",
      tooltip: "The iOS version is on its way.",
      soon: "Coming soon",
    },
  },
  hero: {
    eyebrow: "Movie & TV tracker",
    heading: "Track every show and movie in one place.",
    body: "Episode progress, watchlists, ratings and release reminders, across every streaming service you use.",
    homeAlt: "ShowSeek home screen showing trending and upcoming movies",
    detailAlt: "ShowSeek title details screen with Watch Trailer and Mark as Watched buttons",
  },
  features: {
    heading: "Everything you watch, organized.",
    intro: "One library for every series you are following and every movie on your list.",
    tabs: "ShowSeek features",
    items: {
      progress: {
        title: "Watch progress",
        body: "See the next episode and how far along you are in every series, rewatches included.",
        alt: "Watch Progress screen listing shows with the next episode and a progress bar for each",
      },
      lists: {
        title: "Watch lists",
        body: "Should Watch, Currently Watching, Already Watched, Favorites, plus custom lists you make.",
        alt: "Watch Lists screen with Should Watch, Currently Watching and Already Watched lists",
      },
      shuffle: {
        title: "Shuffle picker",
        body: "Can't decide? Shuffle any list and let ShowSeek pick tonight's watch.",
        alt: "Shuffle dialog over the Should Watch list, landing on Mystic River",
      },
      mood: {
        title: "Mood picker",
        body: "Cozy, mind-bending or spooky. Find something that fits tonight.",
        alt: "Mood Picker screen with Cozy, Mind-Bending, Adrenaline and Heartbreaking moods",
      },
      reminders: {
        title: "Release reminders",
        body: "Get notified on air day or the day before a new episode.",
        alt: "Set Reminder dialog with every episode and on air day options selected",
      },
      share: {
        title: "Share cards",
        body: "Turn any title into a card for your story, in portrait, square or landscape.",
        alt: "Share Card editor for Avengers: Endgame with note, format and style options",
      },
    },
  },
  reviews: {
    heading: "Loved by people who watch a lot.",
    intro: "A few words from ShowSeek users on Google Play.",
    rated: (rating) => `Rated ${rating} out of 5 stars`,
    read: (name) => `Read ${name}'s review on Google Play`,
    from: "Review from",
    readAll: "Read all reviews on Google Play",
    openQuote: "“",
    closeQuote: "”",
  },
  imports: {
    heading: "Works with the apps you already use.",
    intro: "Bring your history over in minutes, then let what you watch elsewhere keep ShowSeek up to date.",
    sources: {
      trakt: {
        title: "Trakt sync",
        body: "Connect your Trakt account and your watch history, ratings and lists come straight over. Nothing to re-enter.",
        link: "Trakt sync guide",
      },
      imdb: {
        title: "IMDb import",
        body: "Already rating on IMDb? Bring your ratings and watchlist with you and pick up right where you left off.",
        link: "IMDb import guide",
      },
      simkl: {
        title: "Simkl import",
        body: "Moving from Simkl? Bring your watch history, ratings and watchlist over and keep going where you left off.",
        link: "Simkl import guide",
      },
      showly: {
        title: "Showly import",
        body: "Coming from Showly? Export a backup and your shows, watched episodes, movies, ratings and custom lists come with you.",
        link: "Showly import guide",
      },
      tvtime: {
        title: "TV Time import",
        body: "Saved your data before TV Time shut down? Bring your official data request, or an export from TV Time Out, Liberator or Data Extractor.",
        link: "TV Time import guide",
      },
      stremio: {
        title: "Stremio sync",
        body: "Link Stremio and anything you finish there, from movies and shows to anime, is marked as watched in ShowSeek.",
        link: "Stremio sync guide",
        note: "Requires Stremio 5",
      },
    },
  },
  faq: { heading: "Frequently asked questions", items: homeFaqs },
  download: {
    heading: "Start your watch library today.",
    body: "Free on Android. Bring your history from Trakt, IMDb, Simkl, Showly, TV Time and more.",
  },
  guide: {
    breadcrumb: "Breadcrumb",
    home: "Home",
    guides: "Guides",
    updated: "Updated",
    formatDate,
    keepReading: "Keep reading",
    read: "Read the guide",
    logo: (brand) => `${brand} logo`,
  },
  footer: {
    tagline: "The movie and TV tracker for keeping up with everything you watch, across every streaming service.",
    product: "Product",
    guides: "Guides",
    guideLabels: {},
    compare: "TV Time alternatives",
    watchOrders: "Watch orders",
    allWatchOrders: "All watch orders",
    support: "Support",
    emailSupport: "Email support",
    playListing: "Google Play listing",
    social: "Social",
    onX: "ShowSeek on X",
    rights: "All rights reserved.",
    tmdb: "Poster artwork via TMDB. ShowSeek is not endorsed or certified by TMDB.",
    privacy: "Privacy Policy",
    terms: "Terms of Service",
    contact: "Contact",
  },
};
