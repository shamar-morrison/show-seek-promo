import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import { HugeiconsIcon } from "@hugeicons/react";
import { Globe02Icon } from "@hugeicons/core-free-icons";
import { useLocale } from "../i18n/context";
import { locales, translatedPage } from "../i18n/locales";

/** This page in every language. A page that only exists in English links to each language's homepage instead. */
function useVersions() {
  const { pathname } = useLocation();
  const { locale } = useLocale();
  const key = translatedPage(pathname)?.key;
  return {
    onlyEnglish: !key,
    versions: locales.map((l) => {
      const current = l.code === locale.code;
      return { ...l, current, href: key ? l[key] : current ? pathname : l.home };
    }),
  };
}

const linkProps = (v: { href: string; lang: string; hreflang: string; current: boolean }) => ({
  href: v.href,
  lang: v.lang,
  hrefLang: v.hreflang,
  "aria-current": v.current ? ("true" as const) : undefined,
});

/** Menu in the navbar. Native <details> and plain links, so it is in the static HTML and opens without JavaScript. */
export function LanguageMenu() {
  const { locale, messages } = useLocale();
  const { versions, onlyEnglish } = useVersions();
  const ref = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const close = () => ref.current?.removeAttribute("open");
    const onPointer = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) close();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape" || !ref.current?.open) return;
      close();
      ref.current.querySelector("summary")?.focus();
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <details ref={ref} className="relative">
      <summary className="flex h-10 cursor-pointer list-none items-center gap-1.5 rounded-full px-2.5 text-sm text-muted transition-colors hover:bg-white/5 hover:text-fg [&::-webkit-details-marker]:hidden">
        <HugeiconsIcon icon={Globe02Icon} size={18} strokeWidth={1.8} aria-hidden />
        <span className="sr-only">{messages.language.label}: </span>
        <span className="uppercase">{locale.code}</span>
      </summary>
      <div className="absolute top-full right-0 mt-2 w-60 rounded-2xl border border-line bg-surface p-2 shadow-2xl shadow-black/60">
        {onlyEnglish && <p className="px-3 py-2 text-xs leading-relaxed text-muted">{messages.language.onlyEnglish}</p>}
        <ul>
          {versions.map((v) => (
            <li key={v.code}>
              <a
                {...linkProps(v)}
                className="block rounded-xl px-3 py-2.5 text-sm text-muted transition-colors hover:bg-white/5 hover:text-fg aria-[current]:font-semibold aria-[current]:text-fg"
              >
                {v.name}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </details>
  );
}

/** The same links in the footer, always visible. */
export function LanguageLinks() {
  const { messages } = useLocale();
  const { versions, onlyEnglish } = useVersions();
  return (
    <nav aria-label={messages.language.label} className="text-sm text-muted">
      {onlyEnglish && <p className="mb-2 text-xs">{messages.language.onlyEnglish}</p>}
      <ul className="flex flex-wrap gap-x-5 gap-y-1">
        {versions.map((v) => (
          <li key={v.code}>
            <a
              {...linkProps(v)}
              className="inline-block py-1 transition-colors hover:text-fg aria-[current]:font-semibold aria-[current]:text-fg"
            >
              {v.name}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
