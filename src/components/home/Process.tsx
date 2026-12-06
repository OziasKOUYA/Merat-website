"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { Icon, type IconName } from "@/components/ui/Icon";
import { cn } from "@/lib/format";

const steps: { icon: IconName; title: string; text: string; time: string }[] = [
  { icon: "calendar", title: "Réservez en ligne", text: "Décrivez l'appareil et la panne, choisissez votre créneau.", time: "1 min" },
  { icon: "support", title: "Diagnostic offert", text: "On examine l'appareil et on vous donne un prix ferme.", time: "15 à 30 min" },
  { icon: "wrench", title: "Réparation suivie", text: "Vous validez, on répare. Suivi en direct par WhatsApp.", time: "Dès 45 min" },
  { icon: "check", title: "Récupérez‑le", text: "En boutique ou livré, avec facture et garantie 3 mois.", time: "Le jour même" },
];

const DURATION = 4200;

/* ——— Écrans animés de chaque étape ——— */

function ScreenBooking() {
  const days = ["Lun 7", "Mar 8", "Mer 9", "Jeu 10", "Ven 11"];
  const slots = ["09:30", "10:30", "11:30", "14:00", "15:00", "16:00"];
  return (
    <div className="flex h-full flex-col">
      <p className="text-xs uppercase tracking-[0.14em] text-faint">Nouveau rendez‑vous</p>
      <p className="mt-1 text-lg">iPhone 13 · Écran cassé</p>
      <div className="mt-5 grid grid-cols-5 gap-1.5">
        {days.map((d, i) => (
          <motion.span
            key={d}
            initial={{ backgroundColor: "#f4f2ee", color: "#262627" }}
            animate={i === 2 ? { backgroundColor: "#262627", color: "#f4f2ee" } : {}}
            transition={{ delay: 0.6 }}
            className="rounded-xl border border-line py-2 text-center text-xs"
          >
            {d}
          </motion.span>
        ))}
      </div>
      <div className="mt-3 grid grid-cols-3 gap-1.5">
        {slots.map((s, i) => (
          <motion.span
            key={s}
            initial={{ backgroundColor: "#fbfaf8", color: "#262627", borderColor: "#dcd8d0" }}
            animate={i === 3 ? { backgroundColor: "#ee5014", color: "#ffffff", borderColor: "#ee5014" } : {}}
            transition={{ delay: 1.3 }}
            className={cn("rounded-lg border py-1.5 text-center text-xs", i === 1 && "text-faint line-through")}
          >
            {s}
          </motion.span>
        ))}
      </div>
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2.1, type: "spring", stiffness: 260, damping: 22 }}
        className="mt-auto flex items-center gap-3 rounded-2xl bg-ink p-3 text-paper"
      >
        <Icon name="check" size={20} className="text-brand" />
        <span className="text-sm">Mercredi 9 à 14:00 · confirmé</span>
      </motion.div>
    </div>
  );
}

function ScreenDiagnostic() {
  const checks = [
    ["Écran", "Dalle fissurée"],
    ["Batterie", "Santé 86 %"],
    ["Face ID", "OK"],
    ["Carte mère", "OK"],
    ["Caméras", "OK"],
  ];
  return (
    <div className="flex h-full flex-col">
      <p className="text-xs uppercase tracking-[0.14em] text-faint">Diagnostic · REP‑48K21</p>
      <ul className="mt-4 space-y-1.5">
        {checks.map(([k, v], i) => (
          <motion.li
            key={k}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.25 + i * 0.32 }}
            className="flex items-center justify-between rounded-xl border border-line/80 bg-card px-3 py-2 text-sm"
          >
            <span className="flex items-center gap-2">
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.45 + i * 0.32, type: "spring", stiffness: 400, damping: 18 }}
                className={cn("flex size-5 items-center justify-center rounded-full text-white", i === 0 ? "bg-brand" : "bg-ink")}
              >
                <Icon name={i === 0 ? "close" : "tick"} size={12} strokeWidth={2} />
              </motion.span>
              {k}
            </span>
            <span className={cn("text-xs", i === 0 ? "text-brand" : "text-muted")}>{v}</span>
          </motion.li>
        ))}
      </ul>
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2.1 }}
        className="mt-auto flex items-end justify-between rounded-2xl border border-line bg-paper p-3"
      >
        <span className="text-sm text-muted">Devis · remplacement écran</span>
        <span className="text-lg" style={{ fontWeight: 500 }}>
          45 000 FCFA
        </span>
      </motion.div>
    </div>
  );
}

function ScreenRepair() {
  const msgs = [
    "Bonjour, votre iPhone est entre les mains de Koffi, notre technicien.",
    "Nouvel écran posé ✔︎ Tests du tactile en cours.",
    "C'est prêt ! Vous pouvez passer le récupérer.",
  ];
  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between">
        <p className="text-xs uppercase tracking-[0.14em] text-faint">Réparation en cours</p>
        <motion.span
          className="text-sm tabular-nums"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <Counter />
        </motion.span>
      </div>
      <div className="mt-3 h-2 overflow-hidden rounded-full bg-paper-3">
        <motion.div className="h-full rounded-full bg-brand" initial={{ width: "8%" }} animate={{ width: "100%" }} transition={{ duration: 3.2, ease: "easeInOut" }} />
      </div>
      <div className="mt-5 space-y-2">
        {msgs.map((m, i) => (
          <motion.div
            key={m}
            initial={{ opacity: 0, y: 10, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 0.3 + i * 1.1, type: "spring", stiffness: 300, damping: 24 }}
            className="flex max-w-[92%] items-start gap-2 rounded-2xl rounded-tl-md bg-[#e7f6e9] px-3 py-2 text-sm text-[#1f3b25]"
          >
            <Icon name="whatsapp" size={15} className="mt-0.5 shrink-0 text-[#25a244]" />
            {m}
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function Counter() {
  const [n, setN] = useState(8);
  useEffect(() => {
    const id = window.setInterval(() => setN((v) => (v >= 100 ? 100 : v + 4)), 120);
    return () => window.clearInterval(id);
  }, []);
  return <>{n} %</>;
}

function ScreenPickup() {
  return (
    <div className="flex h-full flex-col">
      <p className="text-xs uppercase tracking-[0.14em] text-faint">Facture · REP‑48K21</p>
      <motion.div
        initial={{ opacity: 0, y: 20, rotate: -2 }}
        animate={{ opacity: 1, y: 0, rotate: 0 }}
        transition={{ type: "spring", stiffness: 160, damping: 18 }}
        className="mt-4 rounded-2xl border border-dashed border-line bg-card p-4 text-sm"
      >
        {[
          ["Écran iPhone 13", "45 000"],
          ["Main‑d'œuvre", "Incluse"],
          ["Diagnostic", "Offert"],
        ].map(([a, b]) => (
          <p key={a} className="flex justify-between py-1">
            <span className="text-muted">{a}</span>
            <span>{b}</span>
          </p>
        ))}
        <p className="mt-2 flex justify-between border-t border-line pt-2">
          <span>Total</span>
          <span style={{ fontWeight: 500 }}>45 000 FCFA</span>
        </p>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.9, type: "spring", stiffness: 260, damping: 16 }}
        className="mt-auto flex items-center gap-3 rounded-2xl bg-brand-soft p-3 text-brand-deep"
      >
        <Icon name="shield" size={22} />
        <span className="text-sm">Garantie 3 mois activée</span>
      </motion.div>
    </div>
  );
}

const screens = [ScreenBooking, ScreenDiagnostic, ScreenRepair, ScreenPickup];

export function Process() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { margin: "-20% 0px -20% 0px" });
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const [cycle, setCycle] = useState(0);
  const [paused, setPaused] = useState(false);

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
  const Screen = screens[active];

  return (
    <section ref={ref} className="border-t border-line/80 bg-paper py-16 sm:py-28" aria-labelledby="process-title">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="eyebrow">Comment ça marche</p>
            <h2 id="process-title" className="mt-5 text-[clamp(2rem,4vw,3.2rem)] leading-[1.05] tracking-[-0.035em]">
              Quatre étapes, zéro surprise.
            </h2>
          </div>
          <Link href="/reparation#reserver" className="btn btn-brand self-start md:self-auto">
            Prendre rendez‑vous <Icon name="right" size={17} />
          </Link>
        </div>

        <div
          className="mt-14 grid gap-6 lg:grid-cols-[1fr_1.05fr] lg:gap-12"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <ol className="relative grid gap-2">
            {steps.map((s, i) => {
              const on = i === active;
              const done = i < active;
              return (
                <li key={s.title}>
                  <button
                    type="button"
                    onClick={() => pick(i)}
                    aria-current={on ? "step" : undefined}
                    className={cn(
                      "relative flex w-full items-start gap-4 overflow-hidden rounded-2xl border p-4 text-left transition-all duration-500 sm:p-5",
                      on ? "border-ink bg-card shadow-[0_20px_50px_-30px_rgba(38,38,39,0.5)]" : "border-line/80 bg-transparent hover:border-faint",
                    )}
                  >
                    <span
                      className={cn(
                        "relative flex size-11 shrink-0 items-center justify-center rounded-full border transition-colors duration-500",
                        on ? "border-brand bg-brand text-white" : done ? "border-ink bg-ink text-paper" : "border-line bg-card text-ink",
                      )}
                    >
                      <Icon name={done ? "tick" : s.icon} size={19} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex flex-wrap items-baseline justify-between gap-x-3">
                        <span className="text-lg tracking-tight">
                          <span className="mr-2 text-sm text-faint">0{i + 1}</span>
                          {s.title}
                        </span>
                        <span className="text-xs text-muted">{s.time}</span>
                      </span>
                      <span className="mt-1 block text-[0.95rem] leading-relaxed text-muted">{s.text}</span>
                    </span>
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

          {/* Aperçu animé de l'étape */}
          <div className="relative overflow-hidden rounded-[2rem] bg-night p-4 sm:p-8">
            <div aria-hidden className="absolute -right-24 -top-24 size-72 rounded-full bg-[radial-gradient(circle,rgba(238,80,20,0.22),transparent_65%)]" />
            <div className="light-scope relative mx-auto flex h-[25rem] max-w-sm flex-col rounded-[1.6rem] bg-paper p-5 text-ink shadow-[0_40px_80px_-30px_rgba(0,0,0,0.6)] sm:h-[26rem]">
              <div className="mb-4 flex items-center justify-between text-xs text-muted">
                <span className="flex items-center gap-1.5">
                  <span className="size-2 rounded-full bg-brand" /> Merat
                </span>
                <span>Étape {active + 1} / 4</span>
              </div>
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${active}-${cycle}`}
                  initial={{ opacity: 0, y: 16, filter: "blur(6px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -10, filter: "blur(4px)" }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="min-h-0 flex-1"
                >
                  <Screen />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
