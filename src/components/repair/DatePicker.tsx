"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/format";

const WEEK = ["L", "M", "M", "J", "V", "S", "D"];
const iso = (d: Date) => d.toISOString().slice(0, 10);
const utc = (y: number, m: number, d: number) => new Date(Date.UTC(y, m, d));

/**
 * Calendrier mensuel compact (7 colonnes) : s'adapte à toutes les largeurs.
 * Jours désactivés : passés, dimanches, au‑delà de `maxDays`.
 */
export function DatePicker({
  value,
  onChange,
  maxDays = 30,
  isFull,
}: {
  value: string;
  onChange: (iso: string) => void;
  maxDays?: number;
  isFull?: (iso: string) => boolean;
}) {
  const today = useMemo(() => {
    const n = new Date();
    return utc(n.getUTCFullYear(), n.getUTCMonth(), n.getUTCDate());
  }, []);
  const last = useMemo(() => new Date(today.getTime() + maxDays * 86400000), [today, maxDays]);
  const [month, setMonth] = useState(() => {
    const v = value ? new Date(`${value}T00:00:00Z`) : today;
    return utc(v.getUTCFullYear(), v.getUTCMonth(), 1);
  });
  const [dir, setDir] = useState(1);

  const cells = useMemo(() => {
    const y = month.getUTCFullYear();
    const m = month.getUTCMonth();
    const offset = (month.getUTCDay() + 6) % 7; // lundi = 0
    const count = new Date(Date.UTC(y, m + 1, 0)).getUTCDate();
    const out: (Date | null)[] = Array.from({ length: offset }, () => null);
    for (let d = 1; d <= count; d++) out.push(utc(y, m, d));
    return out;
  }, [month]);

  const canPrev = month > utc(today.getUTCFullYear(), today.getUTCMonth(), 1);
  const canNext = utc(month.getUTCFullYear(), month.getUTCMonth() + 1, 1) <= last;
  const go = (delta: number) => {
    setDir(delta);
    setMonth((m) => utc(m.getUTCFullYear(), m.getUTCMonth() + delta, 1));
  };

  const label = month.toLocaleDateString("fr-FR", { month: "long", year: "numeric", timeZone: "UTC" });

  return (
    <div className="w-full min-w-0 rounded-2xl border border-line bg-paper/60 p-3 sm:p-4">
      <div className="mb-3 flex items-center justify-between">
        <button
          type="button"
          onClick={() => go(-1)}
          disabled={!canPrev}
          aria-label="Mois précédent"
          className="flex size-9 items-center justify-center rounded-full border border-line bg-card transition hover:border-ink disabled:opacity-30 disabled:hover:border-line"
        >
          <Icon name="left" size={16} />
        </button>
        <AnimatePresence mode="wait" initial={false}>
          <motion.p
            key={label}
            initial={{ opacity: 0, x: dir * 12 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -dir * 12 }}
            className="text-[0.95rem] capitalize"
            aria-live="polite"
          >
            {label}
          </motion.p>
        </AnimatePresence>
        <button
          type="button"
          onClick={() => go(1)}
          disabled={!canNext}
          aria-label="Mois suivant"
          className="flex size-9 items-center justify-center rounded-full border border-line bg-card transition hover:border-ink disabled:opacity-30 disabled:hover:border-line"
        >
          <Icon name="right" size={16} />
        </button>
      </div>

      <div className="grid grid-cols-7 gap-1 text-center text-[0.7rem] uppercase tracking-wider text-faint">
        {WEEK.map((d, i) => (
          <span key={i} className="py-1">
            {d}
          </span>
        ))}
      </div>
      <div className="mt-1 grid grid-cols-7 gap-1" role="grid" aria-label={`Jours de ${label}`}>
        {cells.map((d, i) => {
          if (!d) return <span key={`e${i}`} />;
          const key = iso(d);
          const sunday = d.getUTCDay() === 0;
          const disabled = d < today || d > last || sunday;
          const full = !disabled && isFull?.(key);
          const selected = value === key;
          const isToday = key === iso(today);
          return (
            <button
              key={key}
              type="button"
              disabled={disabled || full}
              aria-pressed={selected}
              aria-label={d.toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" })}
              onClick={() => onChange(key)}
              className={cn(
                "relative flex h-10 items-center justify-center rounded-xl text-sm transition-all duration-300",
                selected
                  ? "bg-ink text-paper"
                  : disabled || full
                    ? "cursor-not-allowed text-faint/60"
                    : "bg-card text-ink hover:bg-paper-3",
                full && "line-through",
              )}
            >
              {d.getUTCDate()}
              {isToday && !selected && <span className="absolute bottom-1 size-1 rounded-full bg-brand" />}
            </button>
          );
        })}
      </div>
    </div>
  );
}
