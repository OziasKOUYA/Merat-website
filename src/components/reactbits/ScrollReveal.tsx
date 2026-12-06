"use client";

/* Adapté de React Bits — ScrollReveal (GSAP ScrollTrigger, mots révélés au défilement) */
import { useMemo, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { cn } from "@/lib/format";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function ScrollReveal({
  text,
  className,
  accentWords = [],
}: {
  text: string;
  className?: string;
  accentWords?: string[];
}) {
  const ref = useRef<HTMLParagraphElement>(null);
  const words = useMemo(() => text.split(" "), [text]);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const targets = ref.current?.querySelectorAll(".sr-word");
      if (!targets) return;
      gsap.fromTo(
        targets,
        { opacity: 0.14, filter: "blur(3px)" },
        {
          opacity: 1,
          filter: "blur(0px)",
          stagger: 0.06,
          ease: "none",
          scrollTrigger: { trigger: ref.current, start: "top 85%", end: "bottom 55%", scrub: true },
        },
      );
    },
    { scope: ref },
  );

  return (
    <p ref={ref} className={cn(className)}>
      {words.map((w, i) => (
        <span
          key={i}
          className={cn("sr-word inline-block", accentWords.includes(w.replace(/[.,]/g, "")) && "text-brand")}
        >
          {w}
          {i < words.length - 1 && " "}
        </span>
      ))}
    </p>
  );
}
