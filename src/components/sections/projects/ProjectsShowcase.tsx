"use client";

import { AnimatePresence, LayoutGroup, MotionConfig } from "motion/react";
import { useSearchParams } from "next/navigation";
import { Suspense, useCallback, useEffect, useRef, useState } from "react";
import { site } from "@/data/site";
import { FeaturedProject } from "./FeaturedProject";
import { ProjectCard } from "./ProjectCard";
import { ProjectModal } from "./ProjectModal";
import type { ProjectView } from "./types";

const PARAM = "project";

function syncUrl(slug: string | null) {
  const url = new URL(window.location.href);
  if (slug) url.searchParams.set(PARAM, slug);
  else url.searchParams.delete(PARAM);
  window.history.replaceState(null, "", url);
}

/** Client shell: owns which case study is open and keeps `?project=` in sync. */
export function ProjectsShowcase({ projects }: { projects: ProjectView[] }) {
  const [activeSlug, setActiveSlug] = useState<string | null>(null);
  const active = projects.find((p) => p.slug === activeSlug) ?? null;
  const featured = projects.filter((p) => p.featured);
  const others = projects.filter((p) => !p.featured);

  const open = useCallback((slug: string) => {
    setActiveSlug(slug);
    syncUrl(slug);
  }, []);
  const close = useCallback(() => {
    setActiveSlug(null);
    syncUrl(null);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <LayoutGroup>
        <div className="space-y-24 md:space-y-36">
          {featured.map((p, i) => (
            <FeaturedProject key={p.slug} project={p} index={String(i + 1).padStart(2, "0")} reversed={i % 2 === 1} onOpen={open} />
          ))}
        </div>

        {others.length > 0 && (
          <div className="mt-28 md:mt-36">
            <h3 className="mb-8 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-muted">
              {site.projects.otherHeading}
              <span aria-hidden="true" className="h-px flex-1 bg-border" />
            </h3>
            <ul className="grid gap-6 md:grid-cols-2">
              {others.map((p, i) => (
                <ProjectCard key={p.slug} project={p} delay={i * 0.08} onOpen={open} />
              ))}
            </ul>
          </div>
        )}

        <AnimatePresence>{active && <ProjectModal key={active.slug} project={active} onClose={close} />}</AnimatePresence>
      </LayoutGroup>

      <Suspense fallback={null}>
        <DeepLink slugs={projects.map((p) => p.slug)} onOpen={open} />
      </Suspense>
    </MotionConfig>
  );
}

/** Opens the modal once on load when the URL carries `?project=<slug>`. */
function DeepLink({ slugs, onOpen }: { slugs: string[]; onOpen: (slug: string) => void }) {
  const params = useSearchParams();
  const slug = params.get(PARAM);
  const handled = useRef(false);

  useEffect(() => {
    if (handled.current) return;
    handled.current = true;
    if (slug && slugs.includes(slug)) onOpen(slug);
  }, [slug, slugs, onOpen]);

  return null;
}
