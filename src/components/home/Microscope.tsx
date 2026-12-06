"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";

/** Vue « au microscope » d'une carte mère : le réticule vise tour à tour des composants. */
const targets = [
  { x: 270, y: 300, label: "U2 · IC de charge", temp: 350 },
  { x: 610, y: 230, label: "Connecteur Face ID", temp: 280 },
  { x: 540, y: 610, label: "Condensateurs 0201", temp: 320 },
  { x: 250, y: 660, label: "Piste coupée · pont", temp: 300 },
];

const R = 170; // rayon de l'oculaire
const C = 200; // centre du viewBox 400x400

function rand(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function Board() {
  const passives = useMemo(() => {
    const r = rand(42);
    return Array.from({ length: 140 }, () => ({
      x: 40 + r() * 820,
      y: 40 + r() * 820,
      w: r() > 0.5 ? 10 : 6,
      h: r() > 0.5 ? 5 : 3,
      rot: r() > 0.5 ? 0 : 90,
      tone: r() > 0.75 ? "#c4a066" : r() > 0.4 ? "#3a3c40" : "#8b6a4a",
    }));
  }, []);
  const traces = useMemo(() => {
    const r = rand(7);
    return Array.from({ length: 46 }, () => {
      const x = 20 + r() * 860;
      const y = 20 + r() * 860;
      const dx = (r() - 0.5) * 260;
      const dy = (r() - 0.5) * 260;
      return `M${x} ${y} h${dx} l${Math.sign(dy) * 30} ${dy * 0.4} v${dy * 0.6}`;
    });
  }, []);

  return (
    <g>
      <rect width="900" height="900" fill="#17261f" />
      <rect width="900" height="900" fill="url(#pcb-dots)" opacity=".35" />
      {traces.map((d, i) => (
        <path key={i} d={d} fill="none" stroke="#b8955a" strokeOpacity=".32" strokeWidth={i % 5 === 0 ? 3 : 1.4} strokeLinejoin="round" />
      ))}
      {passives.map((p, i) => (
        <g key={i} transform={`translate(${p.x} ${p.y}) rotate(${p.rot})`}>
          <rect x={-p.w / 2} y={-p.h / 2} width={p.w} height={p.h} rx="1" fill={p.tone} />
          <rect x={-p.w / 2} y={-p.h / 2} width={2} height={p.h} fill="#d9d9d6" />
          <rect x={p.w / 2 - 2} y={-p.h / 2} width={2} height={p.h} fill="#d9d9d6" />
        </g>
      ))}
      {/* IC de charge */}
      <g transform="translate(270 300)">
        <rect x="-44" y="-44" width="88" height="88" rx="6" fill="#2b2d31" stroke="#55575c" />
        <circle cx="-30" cy="-30" r="4" fill="#44464b" />
        {Array.from({ length: 8 }).map((_, k) => (
          <g key={k}>
            <rect x={-38 + k * 10} y="-54" width="5" height="9" fill="#d9d9d6" />
            <rect x={-38 + k * 10} y="45" width="5" height="9" fill="#d9d9d6" />
            <rect x="-54" y={-38 + k * 10} width="9" height="5" fill="#d9d9d6" />
            <rect x="45" y={-38 + k * 10} width="9" height="5" fill="#d9d9d6" />
          </g>
        ))}
        <text x="0" y="6" textAnchor="middle" fontSize="12" fill="#77797e" fontFamily="monospace">U2</text>
      </g>
      {/* Connecteur nappe */}
      <g transform="translate(610 230)">
        <rect x="-70" y="-22" width="140" height="44" rx="4" fill="#202226" stroke="#4a4c51" />
        {Array.from({ length: 14 }).map((_, k) => (
          <rect key={k} x={-62 + k * 9} y="-14" width="4" height="28" fill="#c4a066" />
        ))}
      </g>
      {/* Rangée de condensateurs */}
      <g transform="translate(540 610)">
        {Array.from({ length: 6 }).map((_, k) => (
          <g key={k} transform={`translate(${-50 + k * 20} 0)`}>
            <rect x="-6" y="-12" width="12" height="24" rx="1.5" fill="#8b6a4a" />
            <rect x="-6" y="-12" width="12" height="5" fill="#e2e2df" />
            <rect x="-6" y="7" width="12" height="5" fill="#e2e2df" />
          </g>
        ))}
      </g>
      {/* Piste réparée */}
      <g transform="translate(250 660)">
        <path d="M-120 0 H-12" stroke="#c4a066" strokeWidth="5" />
        <path d="M12 0 H120" stroke="#c4a066" strokeWidth="5" />
        <path d="M-14 0 C -6 -10, 6 -10, 14 0" stroke="#e8e8e4" strokeWidth="3" fill="none" />
      </g>
    </g>
  );
}

export function Microscope({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-15% 0px" });
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);

  useEffect(() => {
    if (!inView || reduce) return;
    const id = window.setInterval(() => setI((n) => (n + 1) % targets.length), 3200);
    return () => window.clearInterval(id);
  }, [inView, reduce]);

  const t = targets[i];

  return (
    <div ref={ref} className={className}>
      <div className="relative mx-auto aspect-square w-full max-w-[30rem]">
        <svg viewBox="0 0 400 400" className="absolute inset-0 h-full w-full" aria-hidden>
          <defs>
            <pattern id="pcb-dots" width="12" height="12" patternUnits="userSpaceOnUse">
              <circle cx="6" cy="6" r="1" fill="#2f4a3d" />
            </pattern>
            <clipPath id="lens">
              <circle cx={C} cy={C} r={R} />
            </clipPath>
            <radialGradient id="vignette" cx="50%" cy="50%" r="50%">
              <stop offset="62%" stopColor="#000" stopOpacity="0" />
              <stop offset="100%" stopColor="#000" stopOpacity=".75" />
            </radialGradient>
            <radialGradient id="hot" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ffd2bd" stopOpacity="1" />
              <stop offset="35%" stopColor="#EE5014" stopOpacity=".85" />
              <stop offset="100%" stopColor="#EE5014" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* bague graduée */}
          <motion.g
            style={{ originX: "200px", originY: "200px" }}
            animate={reduce ? undefined : { rotate: 360 }}
            transition={{ duration: 80, repeat: Infinity, ease: "linear" }}
          >
            <circle cx={C} cy={C} r="194" fill="none" stroke="rgba(255,255,255,0.12)" />
            {Array.from({ length: 72 }).map((_, k) => (
              <line
                key={k}
                x1={C}
                y1={C - 194}
                x2={C}
                y2={C - (k % 6 === 0 ? 184 : 189)}
                stroke="rgba(255,255,255,0.28)"
                strokeWidth={k % 6 === 0 ? 1.4 : 0.8}
                transform={`rotate(${k * 5} ${C} ${C})`}
              />
            ))}
          </motion.g>
          <circle cx={C} cy={C} r={R + 6} fill="#0f0f10" stroke="rgba(255,255,255,0.14)" />

          {/* carte qui défile sous l'oculaire */}
          <g clipPath="url(#lens)">
            <motion.g
              animate={{ x: C - t.x, y: C - t.y }}
              initial={false}
              transition={{ type: "spring", stiffness: 38, damping: 14 }}
            >
              <Board />
            </motion.g>
            {/* point de soudure qui chauffe */}
            <motion.circle
              key={`hot-${i}`}
              cx={C}
              cy={C}
              r="26"
              fill="url(#hot)"
              initial={{ opacity: 0, scale: 0.4 }}
              animate={{ opacity: [0, 0, 1, 0.6, 1, 0], scale: [0.4, 0.4, 1, 0.9, 1.05, 0.8] }}
              transition={{ duration: 3, times: [0, 0.3, 0.45, 0.6, 0.75, 1] }}
              style={{ originX: "200px", originY: "200px" }}
            />
            <rect width="400" height="400" fill="url(#vignette)" />
          </g>

          {/* réticule */}
          <g stroke="rgba(255,255,255,0.55)" strokeWidth="1">
            <line x1={C - 60} y1={C} x2={C - 18} y2={C} />
            <line x1={C + 18} y1={C} x2={C + 60} y2={C} />
            <line x1={C} y1={C - 60} x2={C} y2={C - 18} />
            <line x1={C} y1={C + 18} x2={C} y2={C + 60} />
            <circle cx={C} cy={C} r="34" fill="none" strokeDasharray="3 5" />
          </g>
        </svg>

        {/* lectures */}
        <div className="pointer-events-none absolute left-1/2 top-[7%] -translate-x-1/2 rounded-full border border-white/15 bg-night-3/80 px-3 py-1 text-[0.7rem] tracking-[0.18em] text-[#d8d4cc] backdrop-blur">
          ZOOM ×40
        </div>
        <div className="pointer-events-none absolute bottom-[6%] left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full border border-white/15 bg-night-3/85 px-3.5 py-1.5 text-xs text-on-night backdrop-blur">
          <span className="size-1.5 rounded-full bg-brand" />
          <AnimatePresence mode="wait">
            <motion.span key={t.label} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }}>
              {t.label}
            </motion.span>
          </AnimatePresence>
          <span className="text-[#8f8b84]">·</span>
          <AnimatePresence mode="wait">
            <motion.span key={t.temp} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="tabular-nums text-brand">
              {t.temp} °C
            </motion.span>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
