"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/format";

/** Lomé est à GMT+0 toute l'année : on lit l'heure UTC. */
function status(now = new Date()) {
  const day = now.getUTCDay();
  const mins = now.getUTCHours() * 60 + now.getUTCMinutes();
  const ranges: Record<number, [number, number] | null> = {
    0: null,
    1: [480, 1140],
    2: [480, 1140],
    3: [480, 1140],
    4: [480, 1140],
    5: [480, 1140],
    6: [540, 1080],
  };
  const r = ranges[day];
  if (r && mins >= r[0] && mins < r[1]) {
    const h = Math.floor(r[1] / 60);
    return { open: true, label: `Ouvert · jusqu'à ${h} h` };
  }
  return { open: false, label: "Fermé · réservez en ligne" };
}

export function OpenStatus({ className, dark = false }: { className?: string; dark?: boolean }) {
  const [s, setS] = useState<{ open: boolean; label: string } | null>(null);
  useEffect(() => {
    setS(status());
    const id = window.setInterval(() => setS(status()), 60_000);
    return () => window.clearInterval(id);
  }, []);
  if (!s) return <span className={cn("inline-block h-5 w-40", className)} />;
  return (
    <span className={cn("inline-flex items-center gap-2 text-sm", dark ? "text-[#b9b5ae]" : "text-muted", className)}>
      <span className="relative flex size-2.5">
        {s.open && <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500 opacity-50" />}
        <span className={cn("relative inline-flex size-2.5 rounded-full", s.open ? "bg-emerald-500" : "bg-faint")} />
      </span>
      {s.label}
    </span>
  );
}
