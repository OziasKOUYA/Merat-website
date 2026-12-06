"use client";

/* Adapté de React Bits — SpotlightCard */
import { useRef } from "react";
import { cn } from "@/lib/format";

export function SpotlightCard({
  children,
  className,
  color = "rgba(238, 80, 20, 0.10)",
  as: Tag = "div",
}: {
  children: React.ReactNode;
  className?: string;
  color?: string;
  as?: "div" | "article" | "li";
}) {
  const ref = useRef<HTMLDivElement>(null);
  const onMove = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  return (
    <Tag
      ref={ref as React.Ref<HTMLDivElement & HTMLLIElement>}
      onPointerMove={onMove}
      className={cn(
        "group/spot relative isolate overflow-hidden",
        "before:pointer-events-none before:absolute before:inset-0 before:-z-0 before:opacity-0 before:transition-opacity before:duration-500 hover:before:opacity-100",
        "before:bg-[radial-gradient(420px_circle_at_var(--mx)_var(--my),var(--spot),transparent_70%)]",
        className,
      )}
      style={{ ["--spot" as string]: color, ["--mx" as string]: "50%", ["--my" as string]: "50%" }}
    >
      {children}
    </Tag>
  );
}
