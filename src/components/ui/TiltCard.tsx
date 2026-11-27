"use client";

import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { useRef, type HTMLAttributes, type PointerEvent, type ReactNode } from "react";
import { useIsTouch } from "@/hooks/useIsTouch";
import { useReducedMotionPref } from "@/hooks/useReducedMotionPref";
import { cn } from "@/lib/utils";

interface TiltCardProps extends Omit<HTMLAttributes<HTMLDivElement>, "onDrag" | "onDragStart" | "onDragEnd" | "onAnimationStart"> {
  children: ReactNode;
  max?: number;
  glare?: boolean;
  /** Spotlight colour (defaults to accent). */
  spotlight?: string;
  className?: string;
}

const spring = { stiffness: 260, damping: 24 };

/** 3D pointer tilt with a cursor-following spotlight and glare; flat on touch / reduced motion. */
export function TiltCard({ children, max = 10, glare = true, spotlight, className, style, ...rest }: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isTouch = useIsTouch();
  const reduced = useReducedMotionPref();
  const disabled = isTouch || reduced;

  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(py, [0, 1], [max, -max]), spring);
  const rotateY = useSpring(useTransform(px, [0, 1], [-max, max]), spring);

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const nx = (e.clientX - r.left) / r.width;
    const ny = (e.clientY - r.top) / r.height;
    el.style.setProperty("--mx", `${nx * 100}%`);
    el.style.setProperty("--my", `${ny * 100}%`);
    if (disabled) return;
    px.set(nx);
    py.set(ny);
  };
  const onLeave = () => {
    px.set(0.5);
    py.set(0.5);
  };

  return (
    <div style={{ perspective: 1000 }} className="h-full">
      <motion.div
        ref={ref}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        style={{
          ...(disabled ? {} : { rotateX, rotateY, transformStyle: "preserve-3d" }),
          ...(spotlight ? { ["--spot" as string]: spotlight } : {}),
          ...style,
        }}
        className={cn(
          "group/tilt relative h-full overflow-hidden rounded-2xl hairline bg-surface transition-shadow duration-500",
          "hover:shadow-[0_20px_60px_-20px_color-mix(in_oklab,var(--spot,var(--color-accent))_55%,transparent)]",
          className,
        )}
        {...rest}
      >
        {/* spotlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover/tilt:opacity-100"
          style={{
            background:
              "radial-gradient(420px circle at var(--mx,50%) var(--my,50%), color-mix(in oklab, var(--spot, var(--color-accent)) 22%, transparent), transparent 60%)",
          }}
        />
        {glare && !disabled && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-0 mix-blend-overlay transition-opacity duration-500 group-hover/tilt:opacity-100"
            style={{
              background:
                "linear-gradient(115deg, transparent 20%, rgba(255,255,255,0.18) var(--mx,50%), transparent 80%)",
            }}
          />
        )}
        <div className="relative h-full">{children}</div>
      </motion.div>
    </div>
  );
}
