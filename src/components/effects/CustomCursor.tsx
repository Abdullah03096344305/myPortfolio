"use client";

import { motion, useMotionValue, useSpring } from "motion/react";
import { useEffect, useState } from "react";
import { useIsTouch } from "@/hooks/useIsTouch";
import { useReducedMotionPref } from "@/hooks/useReducedMotionPref";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { cn } from "@/lib/utils";

type CursorState = "default" | "link" | "view" | "drag" | "text";

const LABELS: Partial<Record<CursorState, string>> = { view: "View", drag: "Drag" };
const NATIVE = "input, textarea, select, [contenteditable='true']";

/** Dot + spring ring cursor driven by `data-cursor` attributes. Not rendered on touch / reduced motion. */
export function CustomCursor() {
  const isTouch = useIsTouch();
  const reduced = useReducedMotionPref();
  const finePointer = useMediaQuery("(pointer: fine)");
  const enabled = finePointer && !isTouch && !reduced;

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 260, damping: 24, mass: 0.5 });
  const ringY = useSpring(y, { stiffness: 260, damping: 24, mass: 0.5 });

  const [state, setState] = useState<CursorState>("default");
  const [visible, setVisible] = useState(false);
  const [overNative, setOverNative] = useState(false);
  const [pressed, setPressed] = useState(false);

  useEffect(() => {
    if (!enabled) return;
    document.documentElement.classList.add("has-custom-cursor");

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
    };
    const onOver = (e: PointerEvent) => {
      const t = e.target as Element | null;
      if (!t) return;
      setOverNative(Boolean(t.closest(NATIVE)));
      const el = t.closest<HTMLElement>("[data-cursor]");
      const v = el?.dataset.cursor as CursorState | undefined;
      setState(v && ["link", "view", "drag", "text"].includes(v) ? v : t.closest("a, button, [role='button'], label") ? "link" : "default");
    };
    const onLeave = () => setVisible(false);
    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onOver, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    return () => {
      document.documentElement.classList.remove("has-custom-cursor");
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  const hidden = !visible || overNative;
  const ringScale = pressed ? 0.85 : state === "link" ? 1.6 : 1;
  const label = LABELS[state];

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[100]">
      <motion.div
        className="absolute left-0 top-0 -translate-x-1/2 -translate-y-1/2"
        style={{ x: ringX, y: ringY }}
      >
        <motion.div
          className={cn(
            "flex items-center justify-center rounded-full border border-white/70 font-mono text-[11px] uppercase tracking-widest text-white",
            label && "border-transparent bg-white/95 text-black",
          )}
          animate={{
            width: label ? 90 : 40,
            height: label ? 90 : 40,
            scale: state === "text" ? 0 : ringScale,
            opacity: hidden ? 0 : 1,
          }}
          transition={{ type: "spring", stiffness: 260, damping: 24 }}
          style={{ mixBlendMode: label ? "normal" : "difference" }}
        >
          {label}
        </motion.div>
      </motion.div>
      <motion.div
        className="absolute left-0 top-0 -translate-x-1/2 -translate-y-1/2 bg-white"
        style={{ x, y, mixBlendMode: "difference" }}
        animate={{
          width: state === "text" ? 2 : 8,
          height: state === "text" ? 24 : 8,
          borderRadius: state === "text" ? 1 : 999,
          opacity: hidden || state === "link" || label ? 0 : 1,
          scale: pressed ? 1.8 : 1,
        }}
        transition={{ type: "spring", stiffness: 500, damping: 30 }}
      />
    </div>
  );
}
