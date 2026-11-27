"use client";

import { animate, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

interface CounterProps {
  value: number;
  suffix?: string;
  duration?: number;
  className?: string;
}

const fmt = new Intl.NumberFormat("en-US");

/** Counts from 0 to `value` when scrolled into view. Server-rendered with the final value. */
export function Counter({ value, suffix = "", duration = 1.6, className }: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || !inView || reduced) return;
    const controls = animate(0, value, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => {
        el.textContent = fmt.format(Math.round(v)) + suffix;
      },
    });
    return () => controls.stop();
  }, [inView, reduced, value, suffix, duration]);

  return (
    <span ref={ref} className={cn("tabular-nums", className)}>
      {fmt.format(value)}
      {suffix}
    </span>
  );
}
