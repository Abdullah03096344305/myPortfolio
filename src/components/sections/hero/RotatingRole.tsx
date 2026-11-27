"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

/** Vertical slot-machine swap through `roles` every 2.5s; pauses on hover, static under reduced motion. */
export function RotatingRole({ roles }: { roles: string[] }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (paused || reduced || roles.length < 2) return;
    const id = window.setInterval(() => setI((n) => (n + 1) % roles.length), 2500);
    return () => window.clearInterval(id);
  }, [paused, reduced, roles.length]);

  return (
    <span
      className="relative inline-grid overflow-hidden align-bottom"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
    >
      {/* reserve width of the longest role so the line never jumps */}
      <span aria-hidden="true" className="invisible col-start-1 row-start-1 whitespace-nowrap">
        {roles.reduce((a, b) => (b.length > a.length ? b : a), "")}
      </span>
      <span aria-live="polite" aria-atomic="true" className="col-start-1 row-start-1 grid">
        <AnimatePresence initial={false}>
          <motion.span
            key={roles[i]}
            className="text-gradient col-start-1 row-start-1 inline-block whitespace-nowrap"
            initial={reduced ? { opacity: 0 } : { y: "100%", opacity: 0 }}
            animate={{ y: "0%", opacity: 1 }}
            exit={reduced ? { opacity: 0 } : { y: "-100%", opacity: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            {roles[i]}
          </motion.span>
        </AnimatePresence>
      </span>
    </span>
  );
}
