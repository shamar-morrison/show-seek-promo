import { Tooltip } from "@base-ui/react/tooltip";
import appStoreBadge from "../assets/badges/app-store.svg";
import type { ClickPlace } from "../analytics";
import { useLocale } from "../i18n/context";
import type { Messages } from "../i18n/types";
import { DownloadLink } from "./PlayStoreLinks";

// Official store artwork; both rendered at the same height per brand guidelines.
const badgeHeight = "h-12 sm:h-14 w-auto";

export function GooglePlayButton({ place }: { place: ClickPlace }) {
  const { badge, googlePlay } = useLocale().messages.store;
  return (
    <DownloadLink
      place={place}
      className="rounded-[10px] transition-transform duration-300 ease-out-expo hover:-translate-y-0.5 active:scale-[0.98]"
    >
      <img src={badge.src} alt={googlePlay} width={badge.width} height={badge.height} className={badgeHeight} />
    </DownloadLink>
  );
}

export function AppStoreComingSoon({ text }: { text: NonNullable<Messages["store"]["appStore"]> }) {
  return (
    <div className="flex flex-col items-center gap-1.5">
      <Tooltip.Root>
        <Tooltip.Trigger
          aria-disabled="true"
          aria-label={text.label}
          onClick={(e) => e.preventDefault()}
          className="cursor-not-allowed rounded-[10px]"
        >
          <img src={appStoreBadge} alt="" width={120} height={40} className={`${badgeHeight} opacity-40 grayscale`} />
        </Tooltip.Trigger>
        <Tooltip.Portal>
          <Tooltip.Positioner side="bottom" sideOffset={30} className="z-60">
            <Tooltip.Popup className="origin-(--transform-origin) rounded-xl border border-line bg-surface-2 px-3 py-2 text-sm text-fg shadow-xl shadow-black/40 transition-[transform,opacity] duration-150 data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0">
              {text.tooltip}
            </Tooltip.Popup>
          </Tooltip.Positioner>
        </Tooltip.Portal>
      </Tooltip.Root>
      <span className="text-xs font-medium text-muted">{text.soon}</span>
    </div>
  );
}

export function StoreButtons({ place, className = "" }: { place: ClickPlace; className?: string }) {
  const { appStore } = useLocale().messages.store;
  return (
    <div className={`flex flex-wrap items-start gap-3 ${className}`}>
      <GooglePlayButton place={place} />
      {appStore && <AppStoreComingSoon text={appStore} />}
    </div>
  );
}
