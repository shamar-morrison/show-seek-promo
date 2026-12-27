import type { AnchorHTMLAttributes, MouseEvent } from "react";
import { playStoreUrl, trackDownload, trackReview, type ClickPlace } from "../analytics";
import { links } from "../content";
import { ExternalLink } from "./ExternalLink";

type LinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "onClick" | "onAuxClick">;

/** Any click that opens the link. A middle click only shows up as an "auxclick", which the right button causes too. */
const onOpen = (open: (e: MouseEvent<HTMLAnchorElement>) => void) => ({
  onClick: open,
  onAuxClick: (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.button === 1) open(e);
  },
});

/** Leads to the store to get the app. The address in the page stays the plain one; the source is added on opening. */
export function DownloadLink({ place, ...props }: LinkProps & { place: ClickPlace }) {
  return (
    <ExternalLink
      {...props}
      href={links.playStore}
      {...onOpen((e) => {
        e.currentTarget.href = playStoreUrl(place);
        trackDownload(place);
      })}
    />
  );
}

/** Leads to the store to read reviews, so it never counts as a download. */
export function ReviewLink(props: LinkProps) {
  return <ExternalLink {...props} href={links.playStore} {...onOpen(trackReview)} />;
}
