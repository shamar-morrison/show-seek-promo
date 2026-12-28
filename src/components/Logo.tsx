import { useLocale } from "../i18n/context";
import logo from "../assets/logo.webp";

export function Logo({ className = "" }: { className?: string }) {
  const { locale, messages } = useLocale();
  return (
    <a href={`${locale.home}#top`} className={`flex items-center gap-2.5 ${className}`} aria-label={messages.nav.logo}>
      <img src={logo} alt="" width={32} height={32} className="size-8 rounded-[9px]" />
      <span className="font-display text-lg font-bold tracking-tight text-fg">ShowSeek</span>
    </a>
  );
}
