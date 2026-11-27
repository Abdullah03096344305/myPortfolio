"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import type { ProjectView } from "./types";

interface ProjectCoverProps {
  project: ProjectView;
  sizes: string;
  /** Shared-element id so the cover morphs between card and modal. */
  layoutId?: string;
  radius?: number;
  className?: string;
  /** Applied to the inner layer (use for hover scale). */
  innerClassName?: string;
  priority?: boolean;
}

/** Project cover image, or a gradient placeholder with the project name when no screenshot exists yet. */
export function ProjectCover({ project, sizes, layoutId, radius = 0, className, innerClassName, priority = false }: ProjectCoverProps) {
  return (
    <motion.div
      layoutId={layoutId}
      className={cn("relative overflow-hidden bg-elevated", className)}
      style={{ borderRadius: radius }}
      transition={{ type: "spring", stiffness: 260, damping: 30 }}
    >
      <div className={cn("absolute inset-0", innerClassName)}>
        {project.hasCover && project.cover ? (
          <Image src={project.cover} alt="" fill sizes={sizes} priority={priority} className="object-cover object-top" />
        ) : (
          <CoverPlaceholder name={project.name} slug={project.slug} accent={project.accent} />
        )}
      </div>
    </motion.div>
  );
}

function CoverPlaceholder({ name, slug, accent }: { name: string; slug: string; accent: string }) {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 overflow-hidden"
      style={{
        background: `radial-gradient(120% 90% at 15% 10%, color-mix(in oklab, ${accent} 45%, transparent), transparent 60%),
          radial-gradient(90% 80% at 100% 100%, color-mix(in oklab, #22D3EE 25%, transparent), transparent 55%),
          #0B0B12`,
      }}
    >
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
          maskImage: "radial-gradient(ellipse at center, #000 30%, transparent 80%)",
        }}
      />
      <div className="absolute inset-0 grid place-items-center p-6">
        <div className="text-center">
          <p className="font-display text-[clamp(1.75rem,5vw,3.25rem)] font-semibold tracking-tight text-white/90">{name}</p>
          <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.3em]" style={{ color: accent }}>
            /{slug}
          </p>
        </div>
      </div>
    </div>
  );
}
