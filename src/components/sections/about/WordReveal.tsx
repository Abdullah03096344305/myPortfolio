"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { useReducedMotionPref } from "@/hooks/useReducedMotionPref";

/** Paragraphs whose words light up from 20% → 100% opacity, scrubbed by scroll. Full opacity without JS / reduced motion. */
export function WordReveal({ paragraphs }: { paragraphs: readonly string[] }) {
  const scope = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotionPref();

  useGSAP(
    () => {
      const root = scope.current;
      if (reduced || !root) return;
      root.querySelectorAll<HTMLParagraphElement>("p").forEach((p) => {
        const words = p.querySelectorAll<HTMLSpanElement>("[data-word]");
        gsap.fromTo(
          words,
          { opacity: 0.2 },
          {
            opacity: 1,
            ease: "none",
            stagger: 0.1,
            scrollTrigger: { trigger: p, start: "top 85%", end: "bottom 55%", scrub: true },
          },
        );
      });
    },
    { scope, dependencies: [reduced], revertOnUpdate: true },
  );

  return (
    <div ref={scope} className="space-y-6">
      {paragraphs.map((text, i) => (
        <p
          key={i}
          className={
            i === 0
              ? "font-display text-[clamp(1.25rem,2.2vw,1.6rem)] leading-[1.45] font-medium tracking-tight text-text"
              : "text-base leading-[1.7] text-muted md:text-lg"
          }
        >
          {text.split(" ").map((word, w, arr) => (
            <span key={w} data-word="" className="will-change-[opacity]">
              {word}
              {w < arr.length - 1 && " "}
            </span>
          ))}
        </p>
      ))}
    </div>
  );
}
