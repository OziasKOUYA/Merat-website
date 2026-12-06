/* Adapté de React Bits — LogoLoop (défilement infini, pause au survol) */
import { cn } from "@/lib/format";

export function LogoLoop({
  items,
  duration = 40,
  className,
  itemClassName,
}: {
  items: React.ReactNode[];
  duration?: number;
  className?: string;
  itemClassName?: string;
}) {
  const row = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {items.map((it, i) => (
        <li key={i} className={cn("shrink-0 px-6 sm:px-10", itemClassName)}>
          {it}
        </li>
      ))}
    </ul>
  );
  return (
    <div
      className={cn(
        "group relative flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]",
        className,
      )}
    >
      <div
        className="flex w-max animate-marquee group-hover:[animation-play-state:paused]"
        style={{ ["--marquee-duration" as string]: `${duration}s` }}
      >
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
