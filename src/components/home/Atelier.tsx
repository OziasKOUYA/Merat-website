"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { BlurText } from "@/components/reactbits/BlurText";
import { Icon, type IconName } from "@/components/ui/Icon";
import { cn } from "@/lib/format";

/** Position des points sur le visuel (en % de l'image iPhone 16 Pro dos + face). */
const steps: { icon: IconName; title: string; text: string; x: number; y: number; part: string }[] = [
  { icon: "shield", title: "Diagnostic complet", text: "On ouvre, on mesure, on vous explique. Devis clair et gratuit avant toute intervention.", x: 71, y: 52, part: "Tests logiciels et capteurs" },
  { icon: "screen", title: "Vitre & écran", text: "Dalle et verre remplacés, tactile et True Tone recalibrés.", x: 80, y: 26, part: "Écran OLED" },
  { icon: "chip", title: "Micro‑soudure", text: "Au microscope, on reprend les composants de la carte mère : charge, alimentation, Face ID.", x: 30, y: 44, part: "Carte mère" },
  { icon: "battery", title: "Batterie & connecteurs", text: "Batterie neuve calibrée, nappes et connecteur de charge contrôlés.", x: 22, y: 72, part: "Batterie" },
  { icon: "phone", title: "Vitre arrière & caméras", text: "Vitre arrière découpée au laser, modules photo nettoyés ou remplacés.", x: 17, y: 16, part: "Module photo" },
  { icon: "check", title: "Contrôle & restitution", text: "Plus de 30 points vérifiés, appareil nettoyé, garantie remise avec la facture.", x: 71, y: 90, part: "Contrôle qualité" },
];

const DURATION = 3800;

export function Atelier() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { margin: "-25% 0px -25% 0px" });
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [cycle, setCycle] = useState(0);

  // Avance automatique tant que la section est visible
  useEffect(() => {
    if (!inView || paused || reduce) return;
    const id = window.setTimeout(() => {
      setActive((a) => (a + 1) % steps.length);
      setCycle((c) => c + 1);
    }, DURATION);
    return () => window.clearTimeout(id);
  }, [inView, paused, reduce, active, cycle]);

  const pick = (i: number) => {
    setActive(i);
    setCycle((c) => c + 1);
  };

  const s = steps[active];

  return (
    <section
      ref={sectionRef}
      id="atelier"
      aria-labelledby="atelier-title"
      className="relative isolate overflow-hidden bg-night py-14 text-on-night sm:py-28"
    >
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="absolute left-[30%] top-1/2 size-[52rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(238,80,20,0.12),transparent_62%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:120px_100%]" />
      </div>

      <div className="container-x">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="eyebrow eyebrow-dark">L&apos;atelier Merat</p>
            <BlurText
              as="h2"
              id="atelier-title"
              text="Ce qui se passe quand vous nous confiez votre appareil."
              accent={[8, 9]}
              className="mt-4 max-w-2xl text-[clamp(1.9rem,3.6vw,3rem)] leading-[1.06] tracking-[-0.035em]"
            />
          </div>
          <p className="max-w-sm text-[#a9a59e]">
            Six étapes, toujours les mêmes, pour chaque appareil.{" "}
            <span className="hidden sm:inline">Survolez une étape pour voir la pièce concernée.</span>
            <span className="sm:hidden">Touchez un point pour voir la pièce concernée.</span>
          </p>
        </div>

        <div className="mt-8 grid items-center gap-6 sm:mt-12 sm:gap-10 lg:mt-16 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          {/* Vrai téléphone + points d'intervention */}
          <div className="relative mx-auto w-full max-w-[19rem] [perspective:1200px] sm:max-w-[26rem] lg:max-w-[30rem]">
            <motion.div
              className="relative [transform-style:preserve-3d]"
              animate={reduce ? undefined : { rotateY: (s.x - 50) / 9, rotateX: (50 - s.y) / 14 }}
              transition={{ type: "spring", stiffness: 50, damping: 16 }}
            >
              <Image
                src="/produits/iphone-16-pro.webp"
                alt="iPhone 16 Pro vu de dos et de face"
                width={526}
                height={650}
                sizes="(max-width: 1024px) 80vw, 30rem"
                className="h-auto w-full drop-shadow-[0_50px_60px_rgba(0,0,0,0.55)]"
              />
              {steps.map((p, i) => (
                <button
                  key={p.title}
                  type="button"
                  onClick={() => pick(i)}
                  aria-label={p.title}
                  className="absolute -translate-x-1/2 -translate-y-1/2"
                  style={{ left: `${p.x}%`, top: `${p.y}%` }}
                >
                  <span className="relative flex size-7 items-center justify-center">
                    {i === active && (
                      <>
                        <motion.span
                          className="absolute inset-0 rounded-full bg-brand/40"
                          animate={{ scale: [1, 2.6], opacity: [0.7, 0] }}
                          transition={{ duration: 1.6, repeat: Infinity, ease: "easeOut" }}
                        />
                        <motion.span
                          className="absolute inset-0 rounded-full bg-brand/30"
                          animate={{ scale: [1, 2.6], opacity: [0.6, 0] }}
                          transition={{ duration: 1.6, repeat: Infinity, ease: "easeOut", delay: 0.5 }}
                        />
                      </>
                    )}
                    <span
                      className={cn(
                        "relative size-3.5 rounded-full border-2 transition-all duration-500",
                        i === active ? "scale-125 border-white bg-brand" : "border-white/80 bg-night/60",
                      )}
                    />
                  </span>
                </button>
              ))}
              {/* étiquette de la pièce */}
              <AnimatePresence mode="wait">
                <motion.span
                  key={active}
                  initial={{ opacity: 0, filter: "blur(4px)" }}
                  animate={{ opacity: 1, filter: "blur(0px)" }}
                  exit={{ opacity: 0 }}
                  className="pointer-events-none absolute whitespace-nowrap rounded-full border border-white/15 bg-night-3/85 px-3 py-1.5 text-xs text-on-night backdrop-blur"
                  style={{
                    left: `${s.x}%`,
                    top: `${s.y}%`,
                    translate: `${s.x > 50 ? "-108%" : "14%"} -150%`,
                  }}
                >
                  {s.part}
                </motion.span>
              </AnimatePresence>
            </motion.div>
          </div>

          {/* Mobile : une étape à la fois */}
          <div className="sm:hidden">
            <div className="relative overflow-hidden rounded-2xl border border-[#4a4a4e] bg-night-2 p-5">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={active}
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -24 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.25}
                  onDragEnd={(_, info) => {
                    if (info.offset.x < -50) pick((active + 1) % steps.length);
                    else if (info.offset.x > 50) pick((active + steps.length - 1) % steps.length);
                  }}
                  className="min-h-[8.5rem] touch-pan-y"
                >
                  <span className="flex items-center gap-3">
                    <span className="flex size-10 items-center justify-center rounded-xl bg-brand text-white">
                      <Icon name={s.icon} size={19} />
                    </span>
                    <span className="text-xs text-[#8f8b84]">Étape 0{active + 1} / 06</span>
                  </span>
                  <span className="mt-4 block text-[1.15rem] text-on-night">{s.title}</span>
                  <span className="mt-1.5 block text-sm leading-relaxed text-[#a9a59e]">{s.text}</span>
                </motion.div>
              </AnimatePresence>
              <span className="absolute inset-x-0 bottom-0 h-0.5">
                <motion.span
                  key={cycle}
                  className="block h-full origin-left bg-brand"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: inView && !reduce ? 1 : 0 }}
                  transition={{ duration: DURATION / 1000, ease: "linear" }}
                />
              </span>
            </div>
            <div className="mt-3 grid grid-cols-6 gap-1.5" role="tablist" aria-label="Étapes">
              {steps.map((p, i) => (
                <button
                  key={p.title}
                  type="button"
                  role="tab"
                  aria-selected={i === active}
                  aria-label={p.title}
                  onClick={() => pick(i)}
                  className={cn(
                    "flex h-11 items-center justify-center rounded-xl border transition-colors duration-300",
                    i === active ? "border-brand bg-brand/15 text-brand" : "border-line-dark text-[#8f8b84]",
                  )}
                >
                  <Icon name={p.icon} size={17} />
                </button>
              ))}
            </div>
          </div>

          {/* Étapes */}
          <ol className="hidden gap-2.5 sm:grid sm:grid-cols-2" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
            {steps.map((p, i) => {
              const on = i === active;
              return (
                <li key={p.title}>
                  <button
                    type="button"
                    onClick={() => pick(i)}
                    onMouseEnter={() => pick(i)}
                    onFocus={() => pick(i)}
                    aria-current={on ? "step" : undefined}
                    className={cn(
                      "group relative flex h-full w-full flex-col overflow-hidden rounded-2xl border p-5 text-left transition-colors duration-500",
                      on ? "border-[#4a4a4e] bg-night-2" : "border-line-dark bg-transparent hover:border-[#4a4a4e]",
                    )}
                  >
                    <span className="flex items-center gap-3">
                      <span
                        className={cn(
                          "flex size-10 shrink-0 items-center justify-center rounded-xl transition-colors duration-500",
                          on ? "bg-brand text-white" : "bg-night-2 text-[#b9b5ae]",
                        )}
                      >
                        <Icon name={p.icon} size={19} />
                      </span>
                      <span className="text-xs text-[#8f8b84]">0{i + 1}</span>
                    </span>
                    <span className={cn("mt-4 text-[1.05rem] transition-colors", on ? "text-on-night" : "text-[#d8d4cc]")}>{p.title}</span>
                    <span className={cn("mt-1.5 text-sm leading-relaxed text-[#a9a59e]", !on && "hidden sm:block")}>{p.text}</span>
                    {/* progression automatique */}
                    <span className="absolute inset-x-0 bottom-0 h-0.5">
                      {on && (
                        <motion.span
                          key={cycle}
                          className="block h-full origin-left bg-brand"
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: inView && !paused && !reduce ? 1 : 0 }}
                          transition={{ duration: DURATION / 1000, ease: "linear" }}
                        />
                      )}
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
