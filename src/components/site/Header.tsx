"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { nav, site } from "@/lib/site";
import { cn } from "@/lib/format";
import { Logo } from "./Logo";
import { Icon } from "@/components/ui/Icon";
import { useCart } from "@/components/shop/CartProvider";
import { ThemeToggle } from "./ThemeToggle";

export function CartButton({ className }: { className?: string }) {
  const { count, ready } = useCart();
  return (
    <Link
      href="/panier"
      aria-label={`Panier, ${count} article${count > 1 ? "s" : ""}`}
      className={cn(
        "relative inline-flex size-11 items-center justify-center rounded-full border border-line bg-card text-ink transition hover:border-ink",
        className,
      )}
    >
      <Icon name="bag" size={19} />
      {ready && count > 0 && (
        <motion.span
          key={count}
          initial={{ scale: 0.4 }}
          animate={{ scale: 1 }}
          className="absolute -right-1 -top-1 flex min-w-5 items-center justify-center rounded-full bg-brand px-1 text-[0.7rem] leading-5 text-white"
        >
          {count}
        </motion.span>
      )}
    </Link>
  );
}

export function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [pastHero, setPastHero] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setPastHero(window.scrollY > window.innerHeight * 0.85);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  const visible = !isHome || pastHero || open;

  return (
    <>
      <header
        className="fixed inset-x-0 top-0 z-50 px-3 pt-3 transition-[translate,opacity] duration-500 ease-[cubic-bezier(.22,1,.36,1)] sm:px-5"
        style={{ translate: visible ? "0 0" : "0 -130%", opacity: visible ? 1 : 0 }}
        aria-hidden={!visible}
      >
        <div className="mx-auto flex h-16 max-w-[82rem] items-center justify-between gap-4 rounded-full border border-line/70 bg-paper/85 pl-4 pr-2.5 shadow-[0_10px_40px_-24px_rgba(38,38,39,0.35)] backdrop-blur-xl">
          <Logo />
          <nav aria-label="Navigation principale" className="hidden items-center gap-1 lg:flex">
            {nav.map((item) => {
              const active = item.href !== "/#contact" && pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "relative rounded-full px-4 py-2 text-[0.94rem] text-ink-2 transition hover:text-ink",
                    active && "text-ink",
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 -z-10 rounded-full bg-paper-3"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <div className="flex items-center gap-2">
            <a href={`tel:${site.phoneHref}`} className="hidden items-center gap-2 px-3 text-sm text-muted transition hover:text-ink xl:inline-flex">
              <Icon name="call" size={17} /> {site.phone}
            </a>
            <ThemeToggle />
            <CartButton />
            <Link href="/reparation#reserver" className="btn btn-brand hidden h-11 px-5 sm:inline-flex">
              Réserver
            </Link>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
              className="inline-flex size-11 items-center justify-center rounded-full bg-ink text-paper lg:hidden"
            >
              <Icon name={open ? "close" : "menu"} size={19} />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-paper/95 backdrop-blur-xl lg:hidden"
          >
            <nav aria-label="Menu mobile" className="container-x flex h-full flex-col justify-center gap-2 pt-20">
              {nav.map((item, i) => (
                <motion.div
                  key={item.href}
                  initial={{ y: 30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.05 * i, type: "spring", stiffness: 260, damping: 26 }}
                >
                  <Link href={item.href} onClick={() => setOpen(false)} className="flex items-baseline gap-4 border-b border-line py-5">
                    <span className="text-sm text-brand">{item.n}</span>
                    <span className="text-4xl tracking-tight">{item.label}</span>
                    <span className="ml-auto text-sm text-muted">{item.hint}</span>
                  </Link>
                </motion.div>
              ))}
              <Link href="/reparation#reserver" onClick={() => setOpen(false)} className="btn btn-brand mt-8">
                Réserver une réparation
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
