"use client";

/* Adapté de React Bits — CountUp (Motion) */
import { useInView, useMotionValue, useSpring } from "motion/react";
import { useEffect, useRef } from "react";

export function CountUp({ to, suffix = "", duration = 2, className }: { to: number; suffix?: string; duration?: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const value = useMotionValue(0);
  const spring = useSpring(value, { damping: 30 + 10 * duration, stiffness: 100 / duration });
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const fmt = new Intl.NumberFormat("fr-FR");

  useEffect(() => {
    if (inView) value.set(to);
  }, [inView, to, value]);

  useEffect(
    () =>
      spring.on("change", (v) => {
        if (ref.current) ref.current.textContent = fmt.format(Math.round(v)).replace(/ /g, " ") + suffix;
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [spring, suffix],
  );

  return (
    <span ref={ref} className={className}>
      {fmt.format(to).replace(/ /g, " ")}
      {suffix}
    </span>
  );
}
