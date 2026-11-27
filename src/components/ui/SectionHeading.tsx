"use client";

import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  /** Two-digit section index, e.g. "02". */
  index: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
  /** Section id; heading receives `${id}-heading`. */
  id: string;
  className?: string;
}

/** Mono index + eyebrow, large display title whose words rise into view once. */
export function SectionHeading({ index, eyebrow, title, subtitle, id, className }: SectionHeadingProps) {
  const reduced = useReducedMotion();
  const words = title.split(" ");
  return (
    <header className={cn("mb-14 md:mb-20", className)}>
      <p className="mb-5 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-accent">
        <span className="text-muted">{index} /</span>
        <span>{eyebrow}</span>
        <span aria-hidden="true" className="h-px w-12 bg-gradient-to-r from-accent to-transparent" />
      </p>
      <h2
        id={`${id}-heading`}
        aria-label={title}
        className="font-display text-[clamp(2.25rem,5vw,4rem)] font-semibold leading-[1.05] tracking-tight text-text"
      >
        {words.map((word, i) => (
          <span key={i} aria-hidden="true" className="inline-block overflow-hidden pb-[0.1em] align-bottom">
            <motion.span
              className="inline-block"
              initial={reduced ? { opacity: 0 } : { y: "110%" }}
              whileInView={reduced ? { opacity: 1 } : { y: "0%" }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: reduced ? 0.2 : 0.8, ease: [0.16, 1, 0.3, 1], delay: reduced ? 0 : i * 0.07 }}
            >
              {word}
              {i < words.length - 1 && " "}
            </motion.span>
          </span>
        ))}
      </h2>
      {subtitle && <p className="mt-5 max-w-2xl text-lg text-muted">{subtitle}</p>}
    </header>
  );
}
