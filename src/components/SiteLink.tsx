import type { ComponentProps } from "react";
import { Link } from "react-router-dom";
import { useLocale } from "../i18n/context";
import { translatedPage } from "../i18n/locales";

/** "(en inglés)" after a link that leaves the page's language. */
export function EnglishMark() {
  const { messages } = useLocale();
  return (
    <>
      {" "}
      <span className="text-[0.85em] font-normal whitespace-nowrap text-muted">({messages.inEnglish})</span>
    </>
  );
}

type SiteLinkProps = Omit<ComponentProps<typeof Link>, "to"> & {
  to: string;
  /** Pass false only where the mark or the sentence around the link already says it. */
  mark?: boolean;
};

/**
 * A link to another page of this site. On a translated page, links to English-only pages are marked, and they load as
 * new pages so that <html lang> and the rest of the head are the English page's own.
 */
export function SiteLink({ to, mark = true, children, ...props }: SiteLinkProps) {
  const { locale } = useLocale();
  const target = translatedPage(to.split("#")[0])?.locale.code ?? "en";
  if (target === locale.code) {
    return (
      <Link to={to} {...props}>
        {children}
      </Link>
    );
  }
  return (
    <a href={to} hrefLang="en" {...props}>
      {children}
      {mark && <EnglishMark />}
    </a>
  );
}
