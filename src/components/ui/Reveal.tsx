"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

const tags = { div: motion.div, li: motion.li, p: motion.p, section: motion.section, article: motion.article, span: motion.span } as const;

interface RevealProps {
  children: ReactNode;
  delay?: number;
  y?: number;
  as?: keyof typeof tags;
  className?: string;
}

/** Fades and rises into view once; a plain fade under reduced motion. */
export function Reveal({ children, delay = 0, y = 24, as = "div", className }: RevealProps) {
  const reduced = useReducedMotion();
  const Comp = tags[as];
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y: reduced ? 0 : y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: reduced ? 0.2 : 0.7, ease: [0.16, 1, 0.3, 1], delay: reduced ? 0 : delay }}
    >
      {children}
    </Comp>
  );
}
