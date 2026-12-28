import { links } from "../content";
import { absoluteUrl, breadcrumbLd, faqPageLd, howToLd, type PageMeta } from "../seo";
import { alternatesFor } from "./locales";
import type { LocalePack } from "./types";

/** The two translated pages of a language, with their <head>. The English ones are in routes.ts. */
export function translatedPages({ locale, messages, home, guide }: LocalePack): PageMeta[] {
  const inLanguage = locale.lang;
  const file = (path: string) => `${path.slice(1)}.html`;
  return [
    {
      path: locale.home,
      file: file(locale.home),
      lang: locale.lang,
      alternates: alternatesFor("home"),
      title: home.title,
      description: home.description,
      updated: home.updated,
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          name: "ShowSeek",
          url: absoluteUrl(locale.home),
          description: home.appDescription,
          operatingSystem: "ANDROID",
          applicationCategory: "EntertainmentApplication",
          installUrl: links.playStore,
          offers: { "@type": "Offer", price: 0 },
        },
        { ...faqPageLd(messages.faq.items), inLanguage },
      ],
    },
    {
      path: locale.guide,
      file: file(locale.guide),
      lang: locale.lang,
      alternates: alternatesFor("guide"),
      title: guide.title,
      description: guide.description,
      updated: guide.updated,
      jsonLd: [
        {
          ...howToLd({ name: guide.stepsHeading, description: guide.description, path: locale.guide, steps: guide.steps }),
          inLanguage,
        },
        { ...faqPageLd(guide.faqs), inLanguage },
        breadcrumbLd([
          { name: messages.guide.home, path: locale.home },
          { name: guide.label, path: locale.guide },
        ]),
      ],
    },
  ];
}
