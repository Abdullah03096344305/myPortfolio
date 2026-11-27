"use client";

import { motion, useReducedMotion } from "motion/react";
import { Fragment } from "react";

interface FlowDiagramProps {
  main: string[];
  side?: string[];
  accent: string;
  label: string;
}

/** Tiny node-flow diagram: a main pipeline of boxes joined by animated dashed connectors, plus an optional two-way side link. */
export function FlowDiagram({ main, side, accent, label }: FlowDiagramProps) {
  const reduced = useReducedMotion();
  return (
    <div className="rounded-2xl hairline bg-bg/60 p-5 md:p-6">
      <ol aria-label={label} className="flex flex-wrap items-center gap-y-3">
        {main.map((node, i) => (
          <Fragment key={node}>
            <motion.li
              initial={{ opacity: 0, y: reduced ? 0 : 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: reduced ? 0 : 0.25 + i * 0.08, ease: [0.16, 1, 0.3, 1] }}
            >
              <Node accent={accent} first={i === 0} last={i === main.length - 1}>
                {node}
              </Node>
            </motion.li>
            {i < main.length - 1 && (
              <li aria-hidden="true" className="px-1">
                <Connector accent={accent} reduced={Boolean(reduced)} />
              </li>
            )}
          </Fragment>
        ))}
      </ol>
      {side && side.length === 2 && (
        <div className="mt-4 flex flex-wrap items-center gap-1 border-t border-dashed border-border pt-4">
          <Node accent={accent}>{side[0]}</Node>
          <span aria-hidden="true" className="px-1">
            <Connector accent={accent} reduced={Boolean(reduced)} both />
          </span>
          <Node accent={accent}>{side[1]}</Node>
        </div>
      )}
    </div>
  );
}

function Node({ children, accent, first, last }: { children: string; accent: string; first?: boolean; last?: boolean }) {
  const strong = first || last;
  return (
    <span
      className="inline-block rounded-lg border px-3 py-2 font-mono text-xs text-text"
      style={{
        borderColor: strong ? `color-mix(in oklab, ${accent} 60%, transparent)` : "var(--color-border)",
        background: strong ? `color-mix(in oklab, ${accent} 14%, var(--color-elevated))` : "var(--color-elevated)",
      }}
    >
      {children}
    </span>
  );
}

function Connector({ accent, reduced, both = false }: { accent: string; reduced: boolean; both?: boolean }) {
  return (
    <svg width="34" height="12" viewBox="0 0 34 12" className="block" fill="none">
      <motion.line
        x1={both ? 6 : 1}
        y1="6"
        x2="27"
        y2="6"
        stroke={accent}
        strokeWidth="1.5"
        strokeDasharray="3 3"
        animate={reduced ? undefined : { strokeDashoffset: [0, -12] }}
        transition={{ duration: 0.9, ease: "linear", repeat: Infinity }}
      />
      <path d="M27 2 L33 6 L27 10 Z" fill={accent} />
      {both && <path d="M7 2 L1 6 L7 10 Z" fill={accent} />}
    </svg>
  );
}
