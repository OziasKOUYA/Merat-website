"use client";

/* Adapté de React Bits — RotatingText (Motion) */
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/format";

export function RotatingText({
  texts,
  interval = 2400,
  className,
}: {
  texts: string[];
  interval?: number;
  className?: string;
}) {
  const [i, setI] = useState(0);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) return;
    const id = window.setInterval(() => setI((n) => (n + 1) % texts.length), interval);
    return () => window.clearInterval(id);
  }, [texts.length, interval, reduce]);

  const current = texts[i];
  return (
    <span className={cn("relative inline-flex overflow-hidden pb-[0.08em] align-bottom", className)}>
      <span className="sr-only">{texts.join(", ")}</span>
      <AnimatePresence mode="wait" initial={false}>
        <motion.span key={current} className="inline-flex whitespace-pre" aria-hidden>
          {Array.from(current).map((ch, k) => (
            <motion.span
              key={k}
              className="inline-block"
              initial={{ y: "105%", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: "-110%", opacity: 0 }}
              transition={{ type: "spring", damping: 26, stiffness: 340, delay: k * 0.022 }}
            >
              {ch}
            </motion.span>
          ))}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
