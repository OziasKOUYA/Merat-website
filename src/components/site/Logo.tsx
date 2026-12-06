import Link from "next/link";
import { cn } from "@/lib/format";

/** Pictogramme Merat redessiné en SVG (net à toutes les tailles) d'après le logo fourni. */
export function LogoMark({ className, inverted = false }: { className?: string; inverted?: boolean }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden>
      <rect x="2" y="2" width="60" height="60" rx="15" fill={inverted ? "#fbfaf8" : "#fff"} />
      <rect x="4.5" y="4.5" width="55" height="55" rx="13" fill="none" stroke="#EE5014" strokeWidth="3.2" />
      <circle cx="21" cy="20.5" r="9.2" fill="#EE5014" />
      <circle cx="21" cy="43.5" r="9.2" fill="#EE5014" />
      <circle cx="41.5" cy="32" r="9.2" fill="#EE5014" />
      <circle cx="42" cy="15.5" r="3.6" fill="#EE5014" />
      <circle cx="42" cy="48.5" r="3.6" fill="#EE5014" />
      <circle cx="18.2" cy="17.6" r="2.4" fill="#fff" opacity=".35" />
      <circle cx="18.2" cy="40.6" r="2.4" fill="#fff" opacity=".35" />
      <circle cx="38.7" cy="29.1" r="2.4" fill="#fff" opacity=".35" />
    </svg>
  );
}

export function Logo({ dark = false, className }: { dark?: boolean; className?: string }) {
  return (
    <Link href="/" className={cn("group inline-flex items-center gap-3", className)} aria-label="Merat Home Services, accueil">
      <LogoMark className="size-10 shrink-0 drop-shadow-[0_2px_6px_rgba(238,80,20,0.18)] transition-transform duration-500 group-hover:rotate-[-6deg]" />
      <span className="flex flex-col leading-none">
        <span className={cn("text-[1.35rem] tracking-[-0.03em]", dark ? "text-paper" : "text-ink")} style={{ fontWeight: 500 }}>
          Merat
        </span>
        <span className="mt-1 text-[0.62rem] uppercase tracking-[0.22em] text-brand">Home Services</span>
      </span>
    </Link>
  );
}
