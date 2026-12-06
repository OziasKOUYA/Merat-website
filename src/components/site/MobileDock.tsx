"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { Icon, type IconName } from "@/components/ui/Icon";
import { useCart } from "@/components/shop/CartProvider";
import { cn } from "@/lib/format";

/** Barre de navigation façon application, en bas de l'écran sur mobile et tablette. */
const items: { href: string; label: string; icon: IconName; match: (p: string) => boolean }[] = [
  { href: "/", label: "Accueil", icon: "home", match: (p) => p === "/" },
  { href: "/boutique", label: "Boutique", icon: "store", match: (p) => p.startsWith("/boutique") },
  { href: "/reparation#reserver", label: "Réparer", icon: "wrench", match: (p) => p.startsWith("/reparation") },
  { href: "/gaming", label: "Gaming", icon: "gamepad", match: (p) => p.startsWith("/gaming") },
  { href: "/panier", label: "Panier", icon: "bag", match: (p) => p.startsWith("/panier") },
];

export function MobileDock() {
  const pathname = usePathname();
  const { count, ready } = useCart();
  const isHome = pathname === "/";
  const [past, setPast] = useState(false);

  useEffect(() => {
    const onScroll = () => setPast(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const visible = !isHome || past;

  return (
    <nav
      aria-label="Navigation rapide"
      aria-hidden={!visible}
      className="fixed inset-x-0 bottom-0 z-[45] flex justify-center px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] transition-[translate,opacity] duration-500 ease-[cubic-bezier(.22,1,.36,1)] lg:hidden"
      style={{ translate: visible ? "0 0" : "0 140%", opacity: visible ? 1 : 0 }}
    >
      <ul className="grid w-full max-w-md grid-cols-5 items-center rounded-[1.6rem] border border-line/70 bg-paper/85 p-1.5 shadow-[0_18px_50px_-18px_rgba(38,38,39,0.45)] backdrop-blur-xl">
        {items.map((it) => {
          const on = it.match(pathname);
          const center = it.icon === "wrench";
          return (
            <li key={it.href} className="flex justify-center">
              <Link
                href={it.href}
                tabIndex={visible ? undefined : -1}
                aria-current={on ? "page" : undefined}
                className={cn(
                  "relative flex h-14 w-full flex-col items-center justify-center gap-0.5 rounded-[1.2rem] text-[0.68rem] transition-colors",
                  center ? "text-white" : on ? "text-ink" : "text-muted",
                )}
              >
                {center ? (
                  <span className="absolute inset-x-1 inset-y-0.5 rounded-[1.1rem] bg-brand shadow-[0_10px_24px_-10px_rgba(238,80,20,0.8)]" />
                ) : (
                  on && (
                    <motion.span
                      layoutId="dock-pill"
                      className="absolute inset-x-1 inset-y-0.5 rounded-[1.1rem] bg-paper-3"
                      transition={{ type: "spring", stiffness: 400, damping: 34 }}
                    />
                  )
                )}
                <span className="relative">
                  <Icon name={it.icon} size={20} />
                  {it.icon === "bag" && ready && count > 0 && (
                    <motion.span
                      key={count}
                      initial={{ scale: 0.4 }}
                      animate={{ scale: 1 }}
                      className="absolute -right-2.5 -top-1.5 flex min-w-4 items-center justify-center rounded-full bg-brand px-1 text-[0.6rem] leading-4 text-white"
                    >
                      {count}
                    </motion.span>
                  )}
                </span>
                <span className="relative">{it.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
