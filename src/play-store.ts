/** Browsers inside other apps. They show web pages, but many of them fail on links to other apps. */
const IN_APP = /; wv\)|Version\/4\.0 Chrome|BytedanceWebview|musical_ly|trill_|TikTok/i;
/** Those that do open other apps: Instagram, Threads, Facebook and Messenger. TikTok's is not dependable. */
const OPENS_APPS = /Instagram|Barcelona|FB_IAB|FBAV/;

/**
 * An address that opens a Google Play page in the Play Store app, or null where only the web page is safe.
 * The browser shows the web page itself when the phone has no Play Store.
 */
export function playStoreApp(webUrl: string, userAgent: string) {
  if (!/Android/.test(userAgent) || (IN_APP.test(userAgent) && !OPENS_APPS.test(userAgent))) return null;
  const fallback = encodeURIComponent(webUrl);
  return `${webUrl.replace("https:", "intent:")}#Intent;scheme=https;package=com.android.vending;S.browser_fallback_url=${fallback};end`;
}
