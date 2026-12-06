"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { nav, site } from "@/lib/site";
import { Logo } from "@/components/site/Logo";
import { CartButton } from "@/components/site/Header";
import { ThemeToggle } from "@/components/site/ThemeToggle";
import { OpenStatus } from "@/components/site/OpenStatus";
import { Icon, type IconName } from "@/components/ui/Icon";
import { SplitText } from "@/components/reactbits/SplitText";
import { RotatingText } from "@/components/reactbits/RotatingText";
import { Magnet } from "@/components/reactbits/Magnet";
import { HeroPhone } from "./HeroPhone";

const tileIcons: IconName[] = ["store", "wrench", "gamepad", "location"];

const floating = [
  { icon: "chip" as IconName, title: "Micro‑soudure", sub: "au microscope", cls: "left-0 top-[10%] sm:top-[12%]" },
  { icon: "shield" as IconName, title: "Garantie 3 mois", sub: "pièces et main‑d'œuvre", cls: "right-0 top-[64%] sm:top-[52%]" },
  { icon: "clock" as IconName, title: "Écran en 45 min", sub: "si pièce en stock", cls: "left-[6%] bottom-[12%]" },
];

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden" aria-labelledby="hero-title">
      {/* fond : papier, quadrillage très léger, halo graphite */}
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(38,38,39,0.045)_1px,transparent_1px),linear-gradient(to_bottom,rgba(38,38,39,0.045)_1px,transparent_1px)] bg-[size:72px_72px] [mask-image:radial-gradient(ellipse_70%_60%_at_65%_40%,#000_30%,transparent_75%)]" />
        <div className="absolute right-[-10%] top-[8%] size-[46rem] rounded-full bg-paper-3/70 blur-3xl" />
        <div className="grain" />
      </div>

      <div className="container-x flex min-h-[100svh] flex-col pb-5 pt-5">
        {/* Barre supérieure intégrée au hero */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="flex items-center justify-between gap-4"
        >
          <Logo />
          <div className="hidden md:block">
            <OpenStatus />
          </div>
          <div className="flex items-center gap-2">
            <a
              href={`tel:${site.phoneHref}`}
              className="hidden h-11 items-center gap-2 rounded-full border border-line bg-card px-4 text-sm text-ink-2 transition hover:border-ink lg:inline-flex"
            >
              <Icon name="call" size={17} /> {site.phone}
            </a>
            <ThemeToggle />
            <CartButton />
          </div>
        </motion.div>

        {/* Contenu principal */}
        <div className="flex flex-1 flex-col pb-6 pt-7 lg:grid lg:grid-cols-[1.05fr_1fr] lg:items-center lg:gap-6 lg:py-4">
          <div className="contents lg:relative lg:z-10 lg:block lg:max-w-2xl">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.7 }}
              className="eyebrow order-1"
            >
              Atelier de réparation & boutique · {site.city}
            </motion.p>

            <h1 id="hero-title" className="order-2 mt-4 text-[clamp(2.75rem,6.6vw,5.6rem)] sm:mt-6 leading-[0.98] tracking-[-0.045em] text-ink">
              <SplitText as="span" text="On répare" onScroll={false} delay={0.25} className="block" />
              <span className="block">
                <SplitText as="span" text="votre" onScroll={false} delay={0.45} className="inline-block" />{" "}
                <RotatingText
                  texts={["iPhone", "Samsung", "PS5", "MacBook", "Xbox", "iPad"]}
                  className="text-brand"
                />
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.8 }}
              className="order-4 max-w-xl text-[1.02rem] leading-relaxed text-muted sm:text-lg lg:mt-7"
            >
              Micro‑soudure, écrans, batteries, coques et consoles de jeux : nos techniciens remettent vos appareils en
              état, avec diagnostic offert. Et à la boutique Merat Store, iPhone, Samsung et PlayStation vous attendent.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.85, duration: 0.8 }}
              className="order-5 mt-6 grid grid-cols-[1fr_auto] items-center gap-2.5 sm:mt-9 sm:flex sm:flex-wrap sm:gap-3"
            >
              <Magnet strength={7} padding={36} className="max-sm:block">
                <Link href="/reparation#reserver" className="btn btn-brand w-full px-5 sm:w-auto sm:px-7">
                  <Icon name="calendar" size={18} /> <span className="sm:hidden">Réserver</span><span className="hidden sm:inline">Réserver une réparation</span>
                </Link>
              </Magnet>
              <Link href="/boutique" className="btn btn-line px-5">
                Boutique<span className="hidden sm:inline">&nbsp;en ligne</span> <Icon name="right" size={17} />
              </Link>
            </motion.div>

            <motion.ul
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.05, duration: 0.8 }}
              className="order-6 mt-6 flex flex-wrap gap-x-5 gap-y-2 text-[0.82rem] text-ink-2 sm:mt-10 sm:gap-x-7 sm:gap-y-3 sm:text-sm"
            >
              {[
                ["tick", "Diagnostic offert"],
                ["tick", "Devis avant intervention"],
                ["tick", "Intervention à domicile"],
              ].map(([i, t]) => (
                <li key={t} className="flex items-center gap-2">
                  <Icon name={i} size={17} className="text-brand" /> {t}
                </li>
              ))}
            </motion.ul>
          </div>

          {/* Vrai iPhone 17 Pro en 3D */}
          <div className="relative order-3 mx-auto -my-2 aspect-square w-full max-w-[21rem] sm:my-0 sm:max-w-[30rem] lg:order-none lg:max-w-[36rem]">
            {/* anneau en rotation avec un point en orbite */}
            <motion.div
              aria-hidden
              className="absolute inset-[3%] rounded-full border border-dashed border-line"
              animate={{ rotate: 360 }}
              transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
            >
              <span className="absolute -top-1.5 left-1/2 size-3 -translate-x-1/2 rounded-full bg-brand shadow-[0_0_0_6px_rgba(238,80,20,0.15)]" />
              <span className="absolute -bottom-1 left-[30%] size-2 rounded-full bg-ink/30" />
            </motion.div>
            <div aria-hidden className="absolute inset-[16%] rounded-full bg-card/80 shadow-[inset_0_0_80px_rgba(38,38,39,0.05)]" />
            <div aria-hidden className="absolute inset-[24%] rounded-full bg-[radial-gradient(circle,rgba(238,80,20,0.16),transparent_70%)] blur-2xl" />
            <HeroPhone />
            {floating.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 16, filter: "blur(6px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ delay: 1.2 + i * 0.18, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className={`pointer-events-none absolute z-10 flex items-center gap-2 rounded-xl border border-line/80 bg-card/85 py-1.5 pl-1.5 pr-3 shadow-[0_18px_40px_-24px_rgba(38,38,39,0.45)] backdrop-blur-md sm:gap-3 sm:rounded-2xl sm:py-2.5 sm:pl-2.5 sm:pr-4 ${i === 2 ? "max-sm:hidden" : ""} ${f.cls}`}
              >
                <span className="flex size-7 items-center justify-center rounded-lg bg-paper-2 text-ink sm:size-9 sm:rounded-xl">
                  <Icon name={f.icon} size={18} />
                </span>
                <span className="leading-tight">
                  <span className="block text-xs text-ink sm:text-sm">{f.title}</span>
                  <span className="block text-[0.68rem] text-muted sm:text-xs">{f.sub}</span>
                </span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Menu intégré au hero */}
        <nav aria-label="Accès rapides" className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">
          {nav.map((item, i) => (
            <motion.div
              key={item.href}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + i * 0.08, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              <Link
                href={item.href}
                className="group relative flex h-full items-center gap-3 overflow-hidden rounded-[1.2rem] border border-line/80 bg-card/80 p-3 backdrop-blur transition-colors duration-500 hover:border-ink sm:gap-4 sm:rounded-[1.4rem] sm:p-5"
              >
                <span
                  aria-hidden
                  className="absolute inset-0 origin-bottom scale-y-0 bg-ink transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-y-100"
                />
                <span className="relative flex size-9 shrink-0 items-center justify-center rounded-full bg-paper-2 sm:size-11 text-ink transition-colors duration-500 group-hover:bg-brand group-hover:text-white">
                  <Icon name={tileIcons[i]} size={20} />
                </span>
                <span className="relative w-full min-w-0 flex-1">
                  <span className="flex items-baseline gap-2">
                    <span className="text-[0.98rem] text-ink transition-colors sm:text-lg duration-500 group-hover:text-paper">{item.label}</span>
                    <span className="hidden text-xs text-brand sm:inline">{item.n}</span>
                  </span>
                  <span className="block truncate text-xs leading-snug text-muted transition-colors sm:text-sm duration-500 group-hover:text-[#a8a49d]">
                    {item.hint}
                  </span>
                </span>
                <Icon
                  name="upRight"
                  size={18}
                  className="relative hidden shrink-0 text-muted transition-all duration-500 group-hover:rotate-45 group-hover:text-paper sm:block"
                />
              </Link>
            </motion.div>
          ))}
        </nav>
      </div>
    </section>
  );
}
