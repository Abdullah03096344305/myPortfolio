"use client";

import { motion, useScroll, useSpring } from "motion/react";

/** 2px gradient reading-progress bar pinned to the top of the viewport. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 260, damping: 40, restDelta: 0.001 });
  return (
    <motion.div
      aria-hidden="true"
      className="bg-gradient-signature fixed inset-x-0 top-0 z-[70] h-0.5 origin-left"
      style={{ scaleX }}
    />
  );
}
