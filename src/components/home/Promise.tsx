"use client";

import { motion } from "motion/react";
import { Icon, type IconName } from "@/components/ui/Icon";
import { CountUp } from "@/components/reactbits/CountUp";
import { ScrollReveal } from "@/components/reactbits/ScrollReveal";

const promises: { icon: IconName; value?: number; suffix?: string; big?: string; label: string; text: string }[] = [
  { icon: "coins", value: 0, suffix: " FCFA", label: "Diagnostic", text: "On cherche la panne gratuitement, devis avant toute intervention." },
  { icon: "shield", value: 3, suffix: " mois", label: "Garantie", text: "Pièces et main‑d'œuvre garanties sur chaque réparation." },
  { icon: "clock", value: 45, suffix: " min", label: "Écran remplacé", text: "Pour la plupart des iPhone, si la pièce est en stock." },
  { icon: "home", big: "À domicile", label: "Home Services", text: "Un technicien vient chez vous ou au bureau, sur rendez‑vous." },
];

export function Promise() {
  return (
    <section className="container-x py-16 sm:py-32" aria-label="Nos engagements">
      <ScrollReveal
        className="max-w-5xl text-[clamp(1.7rem,3.4vw,2.9rem)] leading-[1.2] tracking-[-0.03em] text-ink"
        text="Chez Merat, on ne vous vend pas un appareil neuf quand le vôtre peut être réparé. On vous explique la panne, on vous donne le prix, et on tient nos délais."
        accentWords={["réparé", "délais"]}
      />

      <div className="mt-10 grid grid-cols-2 gap-2.5 sm:mt-16 sm:gap-3 lg:grid-cols-4">
        {promises.map((p, i) => (
          <motion.div
            key={p.label}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ delay: i * 0.08, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col rounded-[1.3rem] border border-line/80 bg-card p-4 sm:rounded-[1.6rem] sm:p-6"
          >
            <div className="flex items-center gap-2 text-muted sm:gap-3">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-paper-2 text-ink sm:size-10 sm:rounded-xl">
                <Icon name={p.icon} size={19} />
              </span>
              <span className="truncate text-xs sm:text-sm">{p.label}</span>
            </div>
            <p className="mt-5 text-[1.65rem] leading-none sm:mt-8 sm:text-[2.4rem] tracking-[-0.04em]">
              {p.big ?? <CountUp to={p.value ?? 0} suffix={p.suffix} />}
            </p>
            <p className="mt-2 text-[0.8rem] leading-snug text-muted sm:mt-3 sm:text-sm sm:leading-relaxed">{p.text}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
