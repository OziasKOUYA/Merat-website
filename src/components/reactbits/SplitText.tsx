"use client";

/* Adapté de React Bits — SplitText (GSAP SplitText + ScrollTrigger) */
import { useRef } from "react";
import { gsap } from "gsap";
import { SplitText as GSAPSplitText } from "gsap/SplitText";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(GSAPSplitText, ScrollTrigger, useGSAP);

type Props = {
  text: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  className?: string;
  splitType?: "chars" | "words" | "lines";
  delay?: number;
  stagger?: number;
  duration?: number;
  onScroll?: boolean;
  children?: React.ReactNode;
  id?: string;
};

export function SplitText({
  text,
  as: Tag = "h2",
  className,
  splitType = "chars",
  delay = 0,
  stagger = 0.025,
  duration = 0.9,
  onScroll = true,
  children,
  id,
}: Props) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        el.style.visibility = "visible";
        return;
      }
      let split: GSAPSplitText | undefined;
      const run = () => {
        split = new GSAPSplitText(el, {
          type: splitType === "lines" ? "lines" : `words,${splitType === "chars" ? "chars" : ""}`.replace(/,$/, ""),
          linesClass: "split-line",
          wordsClass: "split-word",
          charsClass: "split-char",
          mask: splitType === "lines" ? "lines" : undefined,
        });
        const targets = splitType === "chars" ? split.chars : splitType === "words" ? split.words : split.lines;
        gsap.set(el, { visibility: "visible" });
        gsap.fromTo(
          targets,
          { opacity: 0, yPercent: splitType === "lines" ? 100 : 60, filter: splitType === "lines" ? "none" : "blur(6px)" },
          {
            opacity: 1,
            yPercent: 0,
            filter: "blur(0px)",
            duration,
            delay,
            stagger,
            ease: "power3.out",
            scrollTrigger: onScroll ? { trigger: el, start: "top 88%", once: true } : undefined,
            onComplete: () => {
              gsap.set(targets, { clearProps: "filter" });
            },
          },
        );
      };
      if (document.fonts?.status === "loaded") run();
      else document.fonts.ready.then(run);
      return () => split?.revert();
    },
    { scope: ref, dependencies: [text] },
  );

  return (
    <Tag ref={ref as React.Ref<never>} id={id} className={className} style={{ visibility: "hidden" }}>
      {children ?? text}
    </Tag>
  );
}
