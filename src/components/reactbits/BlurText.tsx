"use client";

/* Adapté de React Bits — BlurText (Motion) */
import { motion, useInView, useReducedMotion } from "motion/react";
import { useRef } from "react";
import { cn } from "@/lib/format";

type Props = {
  text: string;
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
  delay?: number;
  direction?: "top" | "bottom";
  /** Mots (index) à mettre en couleur d'accent */
  accent?: number[];
  id?: string;
};

export function BlurText({ text, as = "h2", className, delay = 0.06, direction = "bottom", accent = [], id }: Props) {
  const ref = useRef<HTMLHeadingElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -12% 0px" });
  const reduce = useReducedMotion();
  const words = text.split(" ");
  const Tag = motion[as];

  return (
    <Tag ref={ref} id={id} className={cn("flex flex-wrap", className)} aria-label={text}>
      {words.map((w, i) => (
        <motion.span
          key={`${w}-${i}`}
          aria-hidden
          className={cn("inline-block will-change-[transform,filter]", accent.includes(i) && "text-brand")}
          initial={reduce ? false : { filter: "blur(10px)", opacity: 0, y: direction === "top" ? -30 : 30 }}
          animate={
            inView
              ? { filter: ["blur(10px)", "blur(4px)", "blur(0px)"], opacity: [0, 0.6, 1], y: [direction === "top" ? -30 : 30, -4, 0] }
              : undefined
          }
          transition={{ duration: 0.75, delay: i * delay, times: [0, 0.5, 1], ease: "easeOut" }}
        >
          {w}
          {i < words.length - 1 && " "}
        </motion.span>
      ))}
    </Tag>
  );
}
