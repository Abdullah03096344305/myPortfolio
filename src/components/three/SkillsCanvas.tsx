"use client";

import dynamic from "next/dynamic";
import { useRef } from "react";
import { useInViewport } from "@/hooks/useInViewport";
import { useIsTouch } from "@/hooks/useIsTouch";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { useReducedMotionPref } from "@/hooks/useReducedMotionPref";
import { useWebGLSupport } from "@/hooks/useWebGLSupport";
import { SkillCloud } from "@/components/sections/skills/SkillCloud";
import { useSkillHighlight } from "@/components/sections/skills/skillStore";
import type { SphereItem } from "@/components/sections/skills/skillMeta";

const SkillsSphere = dynamic(() => import("./SkillsSphere"), { ssr: false, loading: () => null });

interface SkillsCanvasProps {
  items: SphereItem[];
  dragHint: string;
}

/** Client wrapper: WebGL sphere or static tag cloud, off-screen pausing, hover tooltip. */
export function SkillsCanvas({ items, dragHint }: SkillsCanvasProps) {
  const wrap = useRef<HTMLDivElement>(null);
  const webgl = useWebGLSupport();
  const reduced = useReducedMotionPref();
  const isTouch = useIsTouch();
  const narrow = useMediaQuery("(max-width: 767px)");
  const tiny = useMediaQuery("(max-width: 379px)");
  const inView = useInViewport(wrap, "150px");
  const { skill, category } = useSkillHighlight();

  const showScene = webgl === true && !reduced && !tiny;
  const hovered = skill ? items.find((i) => i.name === skill) : undefined;

  return (
    <div
      ref={wrap}
      aria-hidden="true"
      data-cursor={showScene && !isTouch ? "drag" : undefined}
      className="relative aspect-square w-full max-w-[560px] select-none"
    >
      <div
        className="pointer-events-none absolute inset-[12%] rounded-full opacity-30 blur-3xl"
        style={{
          background: "radial-gradient(circle, #7C5CFF 0%, #22D3EE33 45%, transparent 70%)",
        }}
      />
      {showScene ? (
        <SkillsSphere
          items={items}
          paused={!inView}
          lite={isTouch || narrow}
          interactive={!isTouch}
        />
      ) : (
        <SkillCloud items={items} />
      )}

      {showScene && (
        <div className="pointer-events-none absolute inset-x-0 bottom-2 flex justify-center">
          {hovered ? (
            <span
              className="hairline bg-elevated/90 rounded-full px-3 py-1 font-mono text-xs backdrop-blur-md"
              style={{ color: hovered.color }}
            >
              {hovered.name} · {hovered.category}
            </span>
          ) : category ? (
            <span className="hairline bg-elevated/90 text-muted rounded-full px-3 py-1 font-mono text-xs backdrop-blur-md">
              {category}
            </span>
          ) : (
            !isTouch && (
              <span className="text-muted font-mono text-[10px] tracking-[0.25em] uppercase">
                {dragHint}
              </span>
            )
          )}
        </div>
      )}
    </div>
  );
}
