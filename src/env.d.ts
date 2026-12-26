/** Year of the build, injected by Vite (see vite.config.ts). */
declare const __BUILD_YEAR__: number;

interface ImportMetaEnv {
  /** Google Analytics (G-…). Set only in Cloudflare, under Settings → Build → Build variables. */
  readonly VITE_GA_MEASUREMENT_ID?: string;
}
