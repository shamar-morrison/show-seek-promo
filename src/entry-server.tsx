import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import App from "./App";
import { translatedPage } from "./i18n/locales";
import { translatedPages } from "./i18n/pages";
import type { LocalePack } from "./i18n/types";
import { pages as englishPages } from "./routes";

export { watchOrderProblems } from "./watch";
export { SITE_URL } from "./seo";

const packs = Object.values(import.meta.glob<LocalePack>("./i18n/locales/*.tsx", { eager: true, import: "default" }));

export const pages = [...englishPages, ...packs.flatMap(translatedPages)];

/** Build-time only (see scripts/prerender.mjs). Keep this tree in sync with main.tsx so hydration matches. */
export function render(url: string) {
  const code = translatedPage(url)?.locale.code;
  return renderToString(
    <StrictMode>
      <StaticRouter location={url}>
        <App pack={packs.find((p) => p.locale.code === code)} />
      </StaticRouter>
    </StrictMode>,
  );
}
