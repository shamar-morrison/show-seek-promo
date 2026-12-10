import type { ReactNode } from "react";

export type LegalSection = { id: string; heading: string; body: ReactNode };

export type LegalDoc = {
  path: string;
  /** Output file, relative to dist/. */
  file: string;
  /** Short name for breadcrumbs and links. */
  label: string;
  title: string;
  description: string;
  h1: string;
  /** ISO date the document's text last changed; shown on the page and used as the sitemap's lastmod. */
  updated: string;
  intro: ReactNode;
  sections: LegalSection[];
};
