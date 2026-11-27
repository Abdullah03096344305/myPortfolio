"use client";

import { ArrowRight, FileCode2, Leaf, Sparkles, type LucideIcon } from "lucide-react";
import { site } from "@/data/site";
import { Reveal } from "@/components/ui/Reveal";
import { Tag } from "@/components/ui/Tag";
import { TiltCard } from "@/components/ui/TiltCard";
import { ProjectCover } from "./ProjectCover";
import { StatusPill } from "./StatusPill";
import type { ProjectView } from "./types";

const icons: Record<string, LucideIcon> = { docmate: FileCode2, apio: Leaf };

/** Grid card for a non-featured project; the whole card opens the case-study modal. */
export function ProjectCard({ project, delay, onOpen }: { project: ProjectView; delay: number; onOpen: (slug: string) => void }) {
  const Icon = icons[project.slug] ?? Sparkles;
  return (
    <Reveal as="li" delay={delay} className="h-full">
      <div className="h-full transition-transform duration-500 ease-(--ease-out-expo) hover:-translate-y-1.5 focus-within:-translate-y-1.5">
        <TiltCard max={6} spotlight={project.accent} className="focus-within:shadow-[0_20px_60px_-20px_var(--spot)]">
          <article aria-labelledby={`project-${project.slug}`} className="relative flex h-full flex-col">
            <ProjectCover
              project={project}
              layoutId={`cover-${project.slug}`}
              sizes="(min-width: 768px) 560px, 100vw"
              className="aspect-[16/9] border-b border-border"
              innerClassName="transition-transform duration-700 ease-(--ease-out-expo) group-hover/tilt:scale-105"
            />
            <div className="flex flex-1 flex-col p-6 md:p-7">
              <div className="flex items-center justify-between gap-3">
                <span
                  aria-hidden="true"
                  className="grid size-10 place-items-center rounded-xl hairline"
                  style={{ color: project.accent, background: `color-mix(in oklab, ${project.accent} 12%, transparent)` }}
                >
                  <Icon className="size-5" />
                </span>
                <StatusPill status={project.status} />
              </div>
              <h3 id={`project-${project.slug}`} className="mt-5 font-display text-2xl font-semibold tracking-tight">
                {project.name}
              </h3>
              <p className="mt-2 text-muted">{project.tagline}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <li key={t}>
                    <Tag>{t}</Tag>
                  </li>
                ))}
              </ul>
              <p
                aria-hidden="true"
                className="mt-auto flex items-center gap-2 pt-6 font-mono text-xs uppercase tracking-[0.15em] opacity-0 transition-[opacity,transform] duration-500 ease-(--ease-out-expo) -translate-x-2 group-hover/tilt:translate-x-0 group-hover/tilt:opacity-100 group-focus-within/tilt:translate-x-0 group-focus-within/tilt:opacity-100 [@media(pointer:coarse)]:translate-x-0 [@media(pointer:coarse)]:opacity-100"
                style={{ color: project.accent }}
              >
                {site.projects.readMore} <ArrowRight className="size-3.5" />
              </p>
            </div>
            {/* Stretched button: the whole card is the hit target. */}
            <button
              type="button"
              onClick={() => onOpen(project.slug)}
              aria-haspopup="dialog"
              aria-label={`${site.projects.caseStudy}: ${project.name}`}
              data-cursor="view"
              className="absolute inset-0 rounded-2xl focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent"
            />
          </article>
        </TiltCard>
      </div>
    </Reveal>
  );
}
