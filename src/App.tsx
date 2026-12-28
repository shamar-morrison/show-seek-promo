import { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { Tooltip } from "@base-ui/react/tooltip";
import { trackPage } from "./analytics";
import { Navbar } from "./components/Navbar";
import { Footer } from "./sections/Footer";
import { Home } from "./pages/Home";
import { NotFound } from "./pages/NotFound";
import { GuidePage } from "./pages/GuidePage";
import { GuidesIndex } from "./pages/GuidesIndex";
import { guidePath, guides } from "./guides";
import { LocaleProvider, useLocale } from "./i18n/context";
import { translatedPages } from "./i18n/pages";
import type { LocalePack } from "./i18n/types";
import { WatchIndex } from "./pages/WatchIndex";
import { ComparePage } from "./pages/ComparePage";
import { COMPARE_PATH } from "./compare/tvTimeAlternatives";
import { WatchOrderPage } from "./pages/WatchOrderPage";
import { LegalPage } from "./pages/LegalPage";
import { legalDocs } from "./legal";
import { watchOrders, watchPath } from "./watch";
import { guidesIndexPath, pageForPath, watchIndexPath } from "./routes";

/** Scrolls to the URL hash after route changes (e.g. /#features from the 404 page). */
function ScrollToHash() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView();
    } else {
      // Instant: the CSS smooth-scroll default would animate this, and it can be interrupted partway.
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, [pathname, hash]);
  return null;
}

/**
 * The static <head> is written per page at build time; this keeps the tab title right after client-side navigation.
 * Each page view is counted here too, so that it goes out with its own title.
 */
function PageView() {
  const { pathname } = useLocation();
  const { pack } = useLocale();
  useEffect(() => {
    const page = pageForPath(pathname, pack && translatedPages(pack));
    if (page) document.title = page.title;
    trackPage(page?.path ?? pathname, page?.title ?? "Page not found");
  }, [pathname, pack]);
  return null;
}

/** `pack` is set on translated pages. */
export default function App({ pack }: { pack?: LocalePack }) {
  return (
    <LocaleProvider pack={pack}>
      <Tooltip.Provider delay={150}>
        <ScrollToHash />
        <PageView />
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            {pack && (
              <>
                <Route path={pack.locale.home} element={<Home />} />
                <Route path={pack.locale.guide} element={<GuidePage guide={pack.guide} path={pack.locale.guide} />} />
              </>
            )}
            <Route path={guidesIndexPath} element={<GuidesIndex />} />
            {guides.map((g) => (
              <Route key={g.slug} path={guidePath(g.slug)} element={<GuidePage guide={g} path={guidePath(g.slug)} />} />
            ))}
            <Route path={COMPARE_PATH} element={<ComparePage />} />
            <Route path={watchIndexPath} element={<WatchIndex />} />
            {watchOrders.map((o) => (
              <Route key={o.slug} path={watchPath(o.slug)} element={<WatchOrderPage order={o} />} />
            ))}
            {legalDocs.map((d) => (
              <Route key={d.path} path={d.path} element={<LegalPage doc={d} />} />
            ))}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </Tooltip.Provider>
    </LocaleProvider>
  );
}
