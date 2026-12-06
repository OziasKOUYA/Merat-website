"use client";

/* Adapté de React Bits — Magnet */
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/format";

export function Magnet({
  children,
  strength = 4,
  padding = 60,
  className,
}: {
  children: React.ReactNode;
  strength?: number;
  padding?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  // Zone d'attraction seulement avec une souris (inutile et source de débordement sur mobile)
  const [fine, setFine] = useState(false);
  useEffect(() => setFine(window.matchMedia("(pointer: fine)").matches), []);
  const pad = fine ? padding : 0;

  const onMove = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el || e.pointerType !== "mouse") return;
    const r = el.getBoundingClientRect();
    const cx = r.left + r.width / 2;
    const cy = r.top + r.height / 2;
    const dx = e.clientX - cx;
    const dy = e.clientY - cy;
    if (Math.abs(dx) < r.width / 2 + padding && Math.abs(dy) < r.height / 2 + padding) {
      el.style.transform = `translate3d(${dx / strength}px, ${dy / strength}px, 0)`;
    }
  };
  const reset = () => {
    if (ref.current) ref.current.style.transform = "translate3d(0,0,0)";
  };

  return (
    <span
      onPointerMove={onMove}
      onPointerLeave={reset}
      className={cn("inline-block", className)}
      style={{ padding: pad, margin: -pad }}
    >
      <span ref={ref} className="inline-block w-full transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)]">
        {children}
      </span>
    </span>
  );
}
