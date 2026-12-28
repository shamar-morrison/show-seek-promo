import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import { startAnalytics } from "./analytics";
import { translatedPage } from "./i18n/locales";
import type { LocalePack } from "./i18n/types";
import "./index.css";

// ScrollToHash owns the scroll position; browser restoration would race it on reload.
history.scrollRestoration = "manual";

void startAnalytics();

// A translated page needs its own copy before it can hydrate. Each language is a separate file, so nobody loads the others.
const packs = import.meta.glob<LocalePack>("./i18n/locales/*.tsx", { import: "default" });

async function start() {
  const code = translatedPage(location.pathname)?.locale.code;
  const pack = await packs[`./i18n/locales/${code}.tsx`]?.();
  const container = document.getElementById("root")!;
  const app = (
    <StrictMode>
      <BrowserRouter>
        <App pack={pack} />
      </BrowserRouter>
    </StrictMode>
  );

  // Production HTML is prerendered (scripts/prerender.mjs); the dev server serves an empty root.
  if (container.hasChildNodes()) {
    hydrateRoot(container, app);
  } else {
    createRoot(container).render(app);
  }
}

void start();
