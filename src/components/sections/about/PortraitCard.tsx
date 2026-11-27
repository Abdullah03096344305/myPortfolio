"use client";

import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform, type MotionValue } from "motion/react";
import type { PointerEvent } from "react";
import { TiltCard } from "@/components/ui/TiltCard";
import { useIsTouch } from "@/hooks/useIsTouch";
import { useReducedMotionPref } from "@/hooks/useReducedMotionPref";
import { cn } from "@/lib/utils";

interface PortraitCardProps {
  photo?: string;
  alt: string;
  monogram: string;
  badges: readonly string[];
}

const spring = { stiffness: 260, damping: 24 };

/** Corner positions + parallax depth for the orbiting badge chips. */
const slots = [
  { className: "-left-3 top-[12%] md:-left-6", depth: 28, delay: 0 },
  { className: "-right-3 top-[28%] md:-right-8", depth: -22, delay: 0.8 },
  { className: "-left-2 bottom-[22%] md:-left-8", depth: -18, delay: 1.6 },
  { className: "-right-2 bottom-[8%] md:-right-5", depth: 24, delay: 2.4 },
];

function Badge({
  label,
  slot,
  px,
  py,
  animated,
}: {
  label: string;
  slot: (typeof slots)[number];
  px: MotionValue<number>;
  py: MotionValue<number>;
  animated: boolean;
}) {
  const x = useTransform(px, (v) => v * slot.depth);
  const y = useTransform(py, (v) => v * slot.depth);
  return (
    <motion.span
      aria-hidden="true"
      style={animated ? { x, y } : undefined}
      className={cn("absolute z-20", slot.className)}
    >
      <motion.span
        className="glass inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-mono text-[11px] text-text shadow-[0_8px_30px_-12px_rgba(124,92,255,0.7)]"
        animate={animated ? { y: [0, -8, 0] } : undefined}
        transition={animated ? { duration: 4, ease: "easeInOut", repeat: Infinity, delay: slot.delay } : undefined}
      >
        <span className="size-1.5 rounded-full bg-gradient-signature" />
        {label}
      </motion.span>
    </motion.span>
  );
}

/** Tilting portrait with gradient frame, duotone → colour on hover, and parallax badge chips. */
export function PortraitCard({ photo, alt, monogram, badges }: PortraitCardProps) {
  const isTouch = useIsTouch();
  const reduced = useReducedMotionPref();
  const animated = !isTouch && !reduced;
  const px = useSpring(useMotionValue(0), spring);
  const py = useSpring(useMotionValue(0), spring);

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!animated) return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width - 0.5);
    py.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => {
    px.set(0);
    py.set(0);
  };

  return (
    <div onPointerMove={onMove} onPointerLeave={onLeave} className="relative mx-auto w-full max-w-[420px]">
      {/* gradient frame */}
      <div className="rounded-[1.1rem] bg-gradient-signature p-px shadow-[0_30px_80px_-30px_rgba(124,92,255,0.6)]">
        <TiltCard max={8} spotlight="#22D3EE" className="rounded-[1rem] border-0">
          <div className="relative aspect-[4/5] w-full overflow-hidden">
            {photo ? (
              <>
                <Image
                  src={photo}
                  alt={alt}
                  width={1200}
                  height={1500}
                  sizes="(min-width: 1024px) 420px, (min-width: 768px) 40vw, 90vw"
                  priority={false}
                  className="h-full w-full object-cover grayscale-[85%] transition-[filter,transform] duration-700 ease-(--ease-out-expo) group-hover/tilt:scale-[1.03] group-hover/tilt:grayscale-0"
                />
                {/* duotone wash — fades out on hover */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-70 mix-blend-color transition-opacity duration-700 group-hover/tilt:opacity-0"
                  style={{ background: "linear-gradient(160deg, #7C5CFF 0%, #22D3EE 100%)" }}
                />
              </>
            ) : (
              <div
                role="img"
                aria-label={alt}
                className="grid h-full w-full place-items-center"
                style={{
                  background:
                    "radial-gradient(60% 50% at 25% 20%, rgba(124,92,255,0.55), transparent 70%), radial-gradient(55% 45% at 80% 75%, rgba(34,211,238,0.45), transparent 70%), radial-gradient(40% 35% at 70% 20%, rgba(244,114,182,0.3), transparent 70%), #0F0F17",
                }}
              >
                <span className="font-display text-[clamp(5rem,14vw,9rem)] font-semibold tracking-[-0.06em] text-white/90">
                  {monogram}
                </span>
              </div>
            )}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-bg/70 to-transparent"
            />
          </div>
        </TiltCard>
      </div>

      {badges.slice(0, slots.length).map((label, i) => (
        <Badge key={label} label={label} slot={slots[i]} px={px} py={py} animated={animated} />
      ))}
    </div>
  );
}
