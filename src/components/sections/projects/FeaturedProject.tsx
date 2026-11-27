"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { useRef } from "react";
import { site } from "@/data/site";
import { gsap, useGSAP } from "@/lib/gsap";
import { useReducedMotionPref } from "@/hooks/useReducedMotionPref";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { Tag } from "@/components/ui/Tag";
import { ProjectCover } from "./ProjectCover";
import { ProjectLinks } from "./ProjectLinks";
import { StatusPill } from "./StatusPill";
import type { ProjectView } from "./types";

interface FeaturedProjectProps {
  project: ProjectView;
  index: string;
  reversed: boolean;
  onOpen: (slug: string) => void;
}

/** Large alternating row: browser-frame mockup (parallax, hover pan) + story, metrics and CTAs. */
export function FeaturedProject({ project, index, reversed, onOpen }: FeaturedProjectProps) {
  const scope = useRef<HTMLElement>(null);
  const reduced = useReducedMotionPref();
  const pan = project.galleryImages[0];

  useGSAP(
    () => {
      if (reduced) return;
      // Mockup drifts at ~0.9× scroll speed relative to the text (±40px).
      gsap.fromTo(
        "[data-parallax]",
        { y: 40 },
        { y: -40, ease: "none", scrollTrigger: { trigger: scope.current, start: "top bottom", end: "bottom top", scrub: true } },
      );
      gsap.from("[data-reveal]", {
        opacity: 0,
        y: 28,
        duration: 0.8,
        ease: "power3.out",
        stagger: 0.08,
        scrollTrigger: { trigger: scope.current, start: "top 75%", once: true },
      });
    },
    { scope, dependencies: [reduced] },
  );

  const host = project.links.live ? new URL(project.links.live).host : `${project.slug}.app`;

  return (
    <article
      ref={scope}
      aria-labelledby={`project-${project.slug}`}
      className="grid items-center gap-10 md:grid-cols-12 md:gap-14"
      style={{ ["--accent" as string]: project.accent }}
    >
      {/* Mockup */}
      <div data-parallax className={cn("md:col-span-7", reversed && "md:order-2")}>
        <button
          type="button"
          onClick={() => onOpen(project.slug)}
          aria-haspopup="dialog"
          aria-label={`${site.projects.caseStudy}: ${project.name}`}
          data-cursor="view"
          className={cn(
            "group block w-full overflow-hidden rounded-2xl hairline bg-surface text-left transition-[box-shadow,transform,border-color] duration-500 ease-(--ease-out-expo)",
            "hover:-translate-y-1 hover:border-transparent hover:shadow-[0_0_0_1px_var(--accent),0_30px_80px_-30px_var(--accent)]",
            "focus-visible:shadow-[0_0_0_1px_var(--accent),0_30px_80px_-30px_var(--accent)]",
          )}
        >
          <div aria-hidden="true" className="flex items-center gap-3 border-b border-border px-4 py-3">
            <span className="flex gap-1.5">
              <span className="size-2.5 rounded-full bg-[#FF5F57]/80" />
              <span className="size-2.5 rounded-full bg-[#FEBC2E]/80" />
              <span className="size-2.5 rounded-full bg-[#28C840]/80" />
            </span>
            <span className="mx-auto max-w-[60%] truncate rounded-md bg-elevated px-3 py-1 font-mono text-[11px] text-muted">{host}</span>
            <span className="w-10" />
          </div>
          <div className="relative">
            <ProjectCover
              project={project}
              layoutId={`cover-${project.slug}`}
              sizes="(min-width: 1200px) 680px, (min-width: 768px) 58vw, 100vw"
              className="aspect-[16/10]"
              innerClassName="transition-transform duration-700 ease-(--ease-out-expo) group-hover:scale-105"
            />
            {pan && (
              <div aria-hidden="true" className="absolute inset-0 overflow-hidden opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                <Image
                  src={pan}
                  alt=""
                  fill
                  sizes="(min-width: 1200px) 680px, (min-width: 768px) 58vw, 100vw"
                  className="object-cover object-top transition-[object-position] duration-[4000ms] ease-linear group-hover:object-bottom"
                />
              </div>
            )}
          </div>
        </button>
      </div>

      {/* Story */}
      <div className={cn("md:col-span-5", reversed && "md:order-1")}>
        <div data-reveal className="flex items-center gap-4">
          <span className="font-mono text-sm text-muted">{index}</span>
          <span aria-hidden="true" className="h-px w-10 bg-border" />
          <StatusPill status={project.status} />
          {project.period && <span className="hidden font-mono text-xs text-muted sm:inline">{project.period}</span>}
        </div>

        <h3 id={`project-${project.slug}`} data-reveal className="mt-5 font-display text-[clamp(2rem,4vw,3.25rem)] font-semibold leading-none tracking-tight">
          {project.name}
        </h3>
        <p data-reveal className="mt-3 text-lg" style={{ color: project.accent }}>
          {project.tagline}
        </p>

        <ul data-reveal className="mt-6 space-y-3 text-[15px] text-muted">
          {project.highlights.slice(0, 3).map((h) => (
            <li key={h} className="flex gap-3">
              <span aria-hidden="true" className="mt-0.5 shrink-0" style={{ color: project.accent }}>
                ▹
              </span>
              <span>{h}</span>
            </li>
          ))}
        </ul>

        {project.metrics && project.metrics.length > 0 && (
          <dl data-reveal className="mt-6 flex flex-wrap gap-2">
            {project.metrics.map((m) => (
              <div key={m.label} className="rounded-xl hairline bg-surface/60 px-3 py-2">
                <dt className="font-mono text-[10px] uppercase tracking-[0.15em] text-muted">{m.label}</dt>
                <dd className="text-gradient font-display text-lg font-semibold">{m.value}</dd>
              </div>
            ))}
          </dl>
        )}

        <ul data-reveal className="mt-6 flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <li key={t}>
              <Tag>{t}</Tag>
            </li>
          ))}
        </ul>

        <div data-reveal className="mt-8 flex flex-wrap gap-3">
          <Button size="sm" onClick={() => onOpen(project.slug)} aria-haspopup="dialog" icon={<ArrowRight className="size-4" />}>
            {site.projects.caseStudy}
          </Button>
          <ProjectLinks links={project.links} name={project.name} />
        </div>
      </div>
    </article>
  );
}
