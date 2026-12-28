import { createContext, useContext, type ReactNode } from "react";
import { en } from "./en";
import { localeByCode } from "./locales";
import type { LocalePack } from "./types";

const Context = createContext<LocalePack | undefined>(undefined);

/** Without a pack the page is English. The language never changes within a document: other languages load as new pages. */
export function LocaleProvider({ pack, children }: { pack?: LocalePack; children: ReactNode }) {
  return <Context value={pack}>{children}</Context>;
}

export function useLocale() {
  const pack = useContext(Context);
  return { pack, locale: pack?.locale ?? localeByCode("en"), messages: pack?.messages ?? en };
}
