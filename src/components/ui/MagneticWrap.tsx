"use client";

import { motion, useMotionValue, useSpring } from "motion/react";
import { useRef, type PointerEvent, type ReactNode } from "react";
import { useIsTouch } from "@/hooks/useIsTouch";
import { useReducedMotionPref } from "@/hooks/useReducedMotionPref";
import { cn } from "@/lib/utils";

interface MagneticWrapProps {
  children: ReactNode;
  strength?: number;
  className?: string;
}

const spring = { stiffness: 260, damping: 24, mass: 0.6 };

/** Pulls its child toward the pointer while hovered; no-op on touch / reduced motion. */
export function MagneticWrap({ children, strength = 0.35, className }: MagneticWrapProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isTouch = useIsTouch();
  const reduced = useReducedMotionPref();
  const x = useSpring(useMotionValue(0), spring);
  const y = useSpring(useMotionValue(0), spring);
  const disabled = isTouch || reduced;

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (disabled || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * strength);
    y.set((e.clientY - (r.top + r.height / 2)) * strength);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={reset}
      style={disabled ? undefined : { x, y }}
      className={cn("inline-block", className)}
    >
      {children}
    </motion.div>
  );
}
