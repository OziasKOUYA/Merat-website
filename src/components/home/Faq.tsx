"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { faq } from "@/lib/repairs";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/format";
import { site, whatsappLink } from "@/lib/site";

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="container-x grid gap-8 py-16 sm:gap-12 sm:py-32 lg:grid-cols-[0.8fr_1.2fr]" aria-labelledby="faq-title">
      <div className="lg:sticky lg:top-28 lg:self-start">
        <p className="eyebrow">Questions fréquentes</p>
        <h2 id="faq-title" className="mt-5 text-[clamp(2rem,4vw,3.2rem)] leading-[1.05] tracking-[-0.035em]">
          Vous vous demandez sûrement…
        </h2>
        <p className="mt-5 max-w-sm text-muted">Une autre question ? Écrivez‑nous, un technicien vous répond directement.</p>
        <a
          href={whatsappLink("Bonjour Merat, j'ai une question :")}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-line mt-7"
        >
          <Icon name="whatsapp" size={18} /> {site.phone}
        </a>
      </div>

      <ul className="divide-y divide-line border-y border-line">
        {faq.map((f, i) => {
          const isOpen = open === i;
          return (
            <li key={f.q}>
              <h3>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-${i}`}
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-6 py-6 text-left text-lg transition-colors hover:text-ink"
                >
                  <span>{f.q}</span>
                  <span
                    className={cn(
                      "flex size-9 shrink-0 items-center justify-center rounded-full border border-line transition-all duration-500",
                      isOpen && "rotate-45 border-ink bg-ink text-paper",
                    )}
                  >
                    <Icon name="add" size={16} />
                  </span>
                </button>
              </h3>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    id={`faq-${i}`}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <p className="max-w-2xl pb-7 leading-relaxed text-muted">{f.a}</p>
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
