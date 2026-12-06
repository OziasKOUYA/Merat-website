"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { repairServices } from "@/lib/repairs";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/format";
import { Microscope } from "./Microscope";

const microSpecs = [
  { icon: "sparkles", k: "×40", v: "Microscope binoculaire" },
  { icon: "flash", k: "480 °C", v: "Station à air chaud" },
  { icon: "chip", k: "0201", v: "Composants de 0,6 mm" },
] as const;

const microFixes = ["IC de charge", "Face ID", "Baseband / réseau", "IC audio", "Rétroéclairage", "Pistes coupées", "Court‑circuit", "Ne s'allume plus"];

export function Services({ withHeading = true }: { withHeading?: boolean }) {
  const [, ...rest] = repairServices;
  const [open, setOpen] = useState<string | null>(rest[0].id);

  return (
    <section id="services" className="container-x scroll-mt-28 py-16 sm:py-32" aria-labelledby="services-title">
      {withHeading && (
        <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <p className="eyebrow">Nos réparations</p>
            <h2 id="services-title" className="mt-5 max-w-2xl text-[clamp(2rem,4.2vw,3.4rem)] leading-[1.04] tracking-[-0.035em]">
              Du simple écran fissuré à la carte mère grillée.
            </h2>
          </div>
          <Link href="/reparation#reserver" className="btn btn-line self-start lg:self-auto">
            Réserver un diagnostic <Icon name="right" size={17} />
          </Link>
        </div>
      )}

      {/* Vitrine micro‑soudure */}
      <motion.article
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-10%" }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          "relative isolate grid overflow-hidden rounded-[2rem] bg-night text-on-night lg:grid-cols-[1.05fr_1fr]",
          withHeading && "mt-14",
        )}
      >
        <div aria-hidden className="absolute -left-40 -top-40 -z-10 size-[30rem] rounded-full bg-[radial-gradient(circle,rgba(238,80,20,0.16),transparent_65%)]" />
        <div className="flex flex-col justify-center p-7 sm:p-12">
          <span className="w-fit rounded-full border border-brand/40 bg-brand/10 px-3 py-1 text-xs text-[#ffb08f]">Notre spécialité</span>
          <h3 className="mt-5 text-[clamp(1.9rem,3.4vw,2.8rem)] leading-[1.05] tracking-[-0.03em]">Micro‑soudure sur carte mère</h3>
          <p className="mt-4 max-w-lg leading-relaxed text-[#b9b5ae]">
            Quand un téléphone ne s&apos;allume plus, ne charge plus ou perd son Face ID, la panne est souvent un composant
            de quelques dixièmes de millimètre. Au microscope, on le remplace au lieu de vous faire changer d&apos;appareil.
          </p>

          <dl className="mt-8 grid grid-cols-3 gap-2">
            {microSpecs.map((s, i) => (
              <motion.div
                key={s.v}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + i * 0.1, duration: 0.6 }}
                className="rounded-2xl border border-line-dark bg-night-2/70 p-3 sm:p-4"
              >
                <Icon name={s.icon} size={17} className="text-brand" />
                <dt className="mt-3 text-xl tracking-tight sm:text-2xl">{s.k}</dt>
                <dd className="mt-0.5 text-[0.72rem] leading-snug text-[#a9a59e] sm:text-xs">{s.v}</dd>
              </motion.div>
            ))}
          </dl>

          <ul className="mt-6 flex flex-wrap gap-1.5" aria-label="Pannes traitées en micro‑soudure">
            {microFixes.map((f, i) => (
              <motion.li
                key={f}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 + i * 0.05 }}
                className="rounded-full border border-line-dark px-3 py-1.5 text-xs text-[#d8d4cc]"
              >
                {f}
              </motion.li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link href="/reparation?appareil=smartphone#reserver" className="btn btn-brand">
              <Icon name="calendar" size={18} /> Faire diagnostiquer ma carte mère
            </Link>
            <span className="text-sm text-[#8f8b84]">24 à 72 h selon la panne</span>
          </div>
        </div>
        <div className="relative flex items-center justify-center border-t border-line-dark p-6 sm:p-10 lg:border-l lg:border-t-0">
          <Microscope className="w-full" />
        </div>
      </motion.article>

      {/* Les autres réparations */}
      <ul className="mt-4 overflow-hidden rounded-[2rem] border border-line/80 bg-card">
        {rest.map((s, i) => {
          const isOpen = open === s.id;
          return (
            <li key={s.id} className="border-b border-line/80 last:border-b-0">
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpen(isOpen ? null : s.id)}
                onMouseEnter={() => setOpen(s.id)}
                className="group relative flex w-full items-center gap-4 px-5 py-5 text-left sm:gap-6 sm:px-8"
              >
                <span
                  aria-hidden
                  className={cn(
                    "absolute inset-y-0 left-0 w-1 origin-top bg-brand transition-transform duration-500",
                    isOpen ? "scale-y-100" : "scale-y-0",
                  )}
                />
                <span className="hidden w-8 text-sm text-faint sm:block">0{i + 2}</span>
                <span
                  className={cn(
                    "flex size-11 shrink-0 items-center justify-center rounded-2xl transition-colors duration-500",
                    isOpen ? "bg-ink text-paper" : "bg-paper-2 text-ink",
                  )}
                >
                  <Icon name={s.icon} size={20} />
                </span>
                <span className="min-w-0 flex-1 text-lg tracking-tight sm:text-xl">{s.title}</span>
                <span className="hidden rounded-full bg-paper-2 px-3 py-1 text-xs text-muted sm:inline">{s.delay}</span>
                <span
                  className={cn(
                    "flex size-9 shrink-0 items-center justify-center rounded-full border transition-all duration-500",
                    isOpen ? "rotate-45 border-ink bg-ink text-paper" : "border-line text-muted",
                  )}
                >
                  <Icon name="add" size={15} />
                </span>
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="flex flex-col gap-4 px-5 pb-6 sm:flex-row sm:items-end sm:justify-between sm:pl-[8.5rem] sm:pr-8">
                      <p className="max-w-xl leading-relaxed text-muted">{s.text}</p>
                      <div className="flex shrink-0 items-center gap-3">
                        <span className="rounded-full bg-paper-2 px-3 py-1 text-xs text-muted sm:hidden">{s.delay}</span>
                        <Link href="/reparation#reserver" className="inline-flex items-center gap-1.5 text-sm text-ink underline-offset-4 hover:underline">
                          Réserver <Icon name="right" size={15} />
                        </Link>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
