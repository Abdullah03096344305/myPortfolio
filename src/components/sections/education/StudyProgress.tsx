"use client";

import { motion, useReducedMotion } from "motion/react";

interface StudyProgressProps {
  start: string;
  end: string;
}

/** "2022 ━━━━ 2026" bar that fills (scaleX) when scrolled into view, with a tick per year. */
export function StudyProgress({ start, end }: StudyProgressProps) {
  const reduced = useReducedMotion();
  const from = Number.parseInt(start, 10);
  const to = Number.parseInt(end, 10);
  const years = Number.isFinite(from) && Number.isFinite(to) && to > from ? Array.from({ length: to - from + 1 }, (_, i) => from + i) : [];

  return (
    <div role="img" aria-label={`${start} – ${end}`} className="w-full">
      <div className="flex items-center gap-3 font-mono text-xs text-muted">
        <span className="text-text">{start}</span>
        <div className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-white/[0.06]">
          <motion.div
            className="absolute inset-0 origin-left rounded-full bg-gradient-signature shadow-[0_0_18px_var(--color-accent-2)]"
            initial={{ scaleX: reduced ? 1 : 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: "-15% 0px" }}
            transition={{ duration: reduced ? 0 : 1.6, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          />
        </div>
        <span className="text-text">{end}</span>
      </div>
      {years.length > 2 && (
        <div aria-hidden="true" className="mt-2 flex justify-between px-[2.6rem] font-mono text-[10px] text-muted/60">
          {years.map((y) => (
            <span key={y}>{`'${String(y).slice(2)}`}</span>
          ))}
        </div>
      )}
    </div>
  );
}
