import { useEffect, useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { NewTwitterIcon } from "@hugeicons/core-free-icons";
import { links } from "../content";
import { Logo } from "../components/Logo";
import { ExternalLink } from "../components/ExternalLink";
import { LanguageLinks } from "../components/LanguageSwitcher";
import { SiteLink } from "../components/SiteLink";
import { DownloadLink } from "../components/PlayStoreLinks";
import { guidePath, guides } from "../guides";
import { useLocale } from "../i18n/context";
import { watchOrders, watchPath } from "../watch";
import { privacyPolicy, termsOfService } from "../legal";

const heading = "text-sm font-semibold text-fg";

// The full list lives on /watch; the footer shows the first few of each kind.
const footerWatchOrders = [
  ...watchOrders.filter((o) => o.category === "anime").slice(0, 4),
  ...watchOrders.filter((o) => o.category === "movies").slice(0, 4),
];
const linkClass = "text-sm text-muted transition-colors hover:text-fg";

export function Footer() {
  const { locale, messages } = useLocale();
  const { nav, footer } = messages;
  // Starts at the build year to match the prerendered HTML, then corrects itself if a new year has begun since.
  const [year, setYear] = useState(__BUILD_YEAR__);
  useEffect(() => setYear(new Date().getFullYear()), []);

  return (
    <footer className="border-t border-line">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-16 sm:grid-cols-2 sm:px-6 lg:grid-cols-[2fr_1fr_1fr_1fr_1fr_1fr] lg:px-8">
        <div className="max-w-xs">
          <Logo />
          <p className="mt-4 text-sm leading-relaxed text-muted">
            {footer.tagline}
          </p>
        </div>

        <div>
          <h3 className={heading}>{footer.product}</h3>
          <ul className="mt-4 flex flex-col gap-3">
            {[...nav.items, nav.download].map((item) => (
              <li key={item.href}>
                <a href={item.href} className={linkClass}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className={heading}>{footer.guides}</h3>
          <ul className="mt-4 flex flex-col gap-3">
            {guides.map((g) => (
              <li key={g.slug}>
                <SiteLink to={g.brand === "tvtime" ? locale.guide : guidePath(g.slug)} className={linkClass}>
                  {footer.guideLabels[g.slug] ?? g.label}
                </SiteLink>
              </li>
            ))}
            <li>
              <SiteLink to="/compare/tv-time-alternatives" className={linkClass}>
                {footer.compare}
              </SiteLink>
            </li>
          </ul>
        </div>

        <div>
          <h3 className={heading}>{footer.watchOrders}</h3>
          <ul className="mt-4 flex flex-col gap-3">
            {footerWatchOrders.map((o) => (
              <li key={o.slug}>
                <SiteLink to={watchPath(o.slug)} className={linkClass}>
                  {o.name}
                </SiteLink>
              </li>
            ))}
            <li>
              <SiteLink to="/watch" className={`${linkClass} font-semibold`}>
                {footer.allWatchOrders} →
              </SiteLink>
            </li>
          </ul>
        </div>

        <div>
          <h3 className={heading}>{footer.support}</h3>
          <ul className="mt-4 flex flex-col gap-3">
            <li>
              <a href={`mailto:${links.email}`} className={linkClass}>
                {footer.emailSupport}
              </a>
            </li>
            <li>
              <DownloadLink place="footer" className={linkClass}>
                {footer.playListing}
              </DownloadLink>
            </li>
          </ul>
        </div>

        <div>
          <h3 className={heading}>{footer.social}</h3>
          <ul className="mt-4 flex flex-col gap-3">
            <li>
              <ExternalLink
                href={links.x}
                aria-label={footer.onX}
                className="-m-2 inline-flex rounded-full p-2 text-muted transition-colors hover:text-fg"
              >
                <HugeiconsIcon icon={NewTwitterIcon} size={20} strokeWidth={1.8} aria-hidden />
              </ExternalLink>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6 lg:px-8">
          <LanguageLinks />
        </div>
      </div>

      {/* Legal bar */}
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <div className="flex flex-col gap-1">
            <p>&copy; {year} ShowSeek. {footer.rights}</p>
            <p className="text-xs">{footer.tmdb}</p>
          </div>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            <li>
              <SiteLink to={privacyPolicy.path} className="transition-colors hover:text-fg">
                {footer.privacy}
              </SiteLink>
            </li>
            <li>
              <SiteLink to={termsOfService.path} className="transition-colors hover:text-fg">
                {footer.terms}
              </SiteLink>
            </li>
            <li>
              <a href={`mailto:${links.email}`} className="transition-colors hover:text-fg">
                {footer.contact}
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
