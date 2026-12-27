import type { AnchorHTMLAttributes, MouseEvent } from "react";
import { playStoreUrl, trackDownload, trackReview, type ClickPlace } from "../analytics";
import { links } from "../content";
import { playStoreApp } from "../play-store";
import { ExternalLink } from "./ExternalLink";

type LinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "onClick" | "onAuxClick">;

/** Any click that opens the link. A middle click only shows up as an "auxclick", which the right button causes too. */
const onOpen = (open: (e: MouseEvent<HTMLAnchorElement>) => void) => ({
  onClick: open,
  onAuxClick: (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.button === 1) open(e);
  },
});

/** Sends an opened link to the Play Store app where that works. Afterwards it is a plain link again, for anyone who copies it. */
function openStore(link: HTMLAnchorElement, webUrl: string) {
  const app = playStoreApp(webUrl, navigator.userAgent);
  link.href = app ?? webUrl;
  // In a new tab, an empty one would stay behind.
  if (app) link.target = "_self";
  setTimeout(() => {
    link.href = links.playStore;
    link.target = "_blank";
  });
}

/** Leads to the store to get the app. The address in the page stays the plain one; the source is added on opening. */
export function DownloadLink({ place, ...props }: LinkProps & { place: ClickPlace }) {
  return (
    <ExternalLink
      {...props}
      href={links.playStore}
      {...onOpen((e) => {
        openStore(e.currentTarget, playStoreUrl(place));
        trackDownload(place);
      })}
    />
  );
}

/** Leads to the store to read reviews, so it never counts as a download. */
export function ReviewLink(props: LinkProps) {
  return (
    <ExternalLink
      {...props}
      href={links.playStore}
      {...onOpen((e) => {
        openStore(e.currentTarget, links.playStore);
        trackReview();
      })}
    />
  );
}
